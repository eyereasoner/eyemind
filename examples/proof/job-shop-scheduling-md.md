# Proof in Logic Markdown

## Answers

### best(?ready)

- best(9)

### optimal(?ready, ?one, ?two, ?three)

- optimal(9, \[0, 3\], \[0, 5\], \[3, 5\])
- optimal(9, \[0, 3\], \[0, 5\], \[3, 6\])
- optimal(9, \[0, 3\], \[1, 5\], \[3, 5\])
- optimal(9, \[0, 3\], \[1, 5\], \[3, 6\])
- optimal(9, \[0, 4\], \[0, 5\], \[3, 6\])
- optimal(9, \[0, 4\], \[1, 5\], \[3, 6\])
- optimal(9, \[0, 4\], \[2, 5\], \[3, 6\])
- optimal(9, \[2, 5\], \[0, 5\], \[0, 2\])
- optimal(9, \[2, 6\], \[0, 5\], \[0, 2\])
- optimal(9, \[2, 6\], \[0, 5\], \[0, 3\])
- optimal(9, \[2, 6\], \[1, 5\], \[0, 3\])

### plans(?number)

- plans(35)

## Check results

### best(?ready)

- [x] best(9)

### optimal(?ready, (?a, ?b), (?c, ?d), (?e, ?f))

- [x] optimal(9, \[0, 3\], \[0, 5\], \[3, 5\])
- [x] optimal(9, \[0, 3\], \[0, 5\], \[3, 6\])
- [x] optimal(9, \[0, 3\], \[1, 5\], \[3, 5\])
- [x] optimal(9, \[0, 3\], \[1, 5\], \[3, 6\])
- [x] optimal(9, \[0, 4\], \[0, 5\], \[3, 6\])
- [x] optimal(9, \[0, 4\], \[1, 5\], \[3, 6\])
- [x] optimal(9, \[0, 4\], \[2, 5\], \[3, 6\])
- [x] optimal(9, \[2, 5\], \[0, 5\], \[0, 2\])
- [x] optimal(9, \[2, 6\], \[0, 5\], \[0, 2\])
- [x] optimal(9, \[2, 6\], \[0, 5\], \[0, 3\])
- [x] optimal(9, \[2, 6\], \[1, 5\], \[0, 3\])

## Steps

### question 1(9)

Clause 20, line 91:

?ready = 9

- best(9)

### best(9)

Clause 17, line 76:

?time = ?A, ?one = ?B, ?two = ?C, ?three = ?D, `List0` = \[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10\], ?ready = 9

- every ?A for schedule(?A, ?B, ?C, ?D), ?time must be a number or a date: \[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10\]
- 9 = min(\[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10\])

### 9 = min(\[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10\])

Clause 217:

`A` = 9, `As` = \[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10\], `V` = 9

- md:furthest(min, \[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10\], 9, 9)

### schedule(9, \[0, 3\], \[0, 5\], \[3, 5\])

Clause 16, line 66:

?a = 0, ?b = 3, ?c = 0, ?d = 5, ?e = 3, ?f = 5, ?r = 5, ?s = 9, ?t = 8, ?ready = 9

- fits(1, 0, 3, 2, 0, 5)
- fits(1, 0, 3, 3, 3, 5)
- fits(2, 0, 5, 3, 3, 5)
- plan(1, 0, 3, 5)
- plan(2, 0, 5, 9)
- plan(3, 3, 5, 8)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 9 = max(5, max(9, 8))

### fits(1, 0, 3, 2, 0, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 3, ?r = 5, ?k = 2, ?c = 0, ?d = 5, ?s = 9

- plan(1, 0, 3, 5)
- plan(2, 0, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 3, 2, 0, 5)

### plan(1, 0, 3, 5)

Clause 11, line 30:

?job = 1, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?first = 0, ?second = 3, ?ready = 5

- job(1, mill, 3, lathe, 2)
- hour(0)
- hour(3)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 3 \<= 3
- ?hoursB must be a number
- 5 = 3 + 2

### plan(2, 0, 5, 9)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 0, ?second = 5, ?ready = 9

- job(2, lathe, 2, mill, 4)
- hour(0)
- hour(5)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 2 \<= 5
- ?hoursB must be a number
- 9 = 5 + 4

### fits(1, 0, 3, 3, 3, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 3, ?r = 5, ?k = 3, ?c = 3, ?d = 5, ?s = 8

- plan(1, 0, 3, 5)
- plan(3, 3, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- not clash(1, 0, 3, 3, 3, 5)

### plan(3, 3, 5, 8)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 3, ?second = 5, ?ready = 8

- job(3, mill, 2, lathe, 3)
- hour(3)
- hour(5)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 3 + 2 \<= 5
- ?hoursB must be a number
- 8 = 5 + 3

### fits(2, 0, 5, 3, 3, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 3, ?d = 5, ?s = 8

- plan(2, 0, 5, 9)
- plan(3, 3, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 3, 5)

### schedule(9, \[0, 3\], \[0, 5\], \[3, 6\])

Clause 16, line 66:

?a = 0, ?b = 3, ?c = 0, ?d = 5, ?e = 3, ?f = 6, ?r = 5, ?s = 9, ?t = 9, ?ready = 9

- fits(1, 0, 3, 2, 0, 5)
- fits(1, 0, 3, 3, 3, 6)
- fits(2, 0, 5, 3, 3, 6)
- plan(1, 0, 3, 5)
- plan(2, 0, 5, 9)
- plan(3, 3, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 9 = max(5, max(9, 9))

### fits(1, 0, 3, 3, 3, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 3, ?r = 5, ?k = 3, ?c = 3, ?d = 6, ?s = 9

- plan(1, 0, 3, 5)
- plan(3, 3, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- not clash(1, 0, 3, 3, 3, 6)

### plan(3, 3, 6, 9)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 3, ?second = 6, ?ready = 9

- job(3, mill, 2, lathe, 3)
- hour(3)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 3 + 2 \<= 6
- ?hoursB must be a number
- 9 = 6 + 3

### fits(2, 0, 5, 3, 3, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 3, ?d = 6, ?s = 9

- plan(2, 0, 5, 9)
- plan(3, 3, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 3, 6)

### schedule(10, \[0, 3\], \[0, 6\], \[3, 5\])

Clause 16, line 66:

?a = 0, ?b = 3, ?c = 0, ?d = 6, ?e = 3, ?f = 5, ?r = 5, ?s = 10, ?t = 8, ?ready = 10

- fits(1, 0, 3, 2, 0, 6)
- fits(1, 0, 3, 3, 3, 5)
- fits(2, 0, 6, 3, 3, 5)
- plan(1, 0, 3, 5)
- plan(2, 0, 6, 10)
- plan(3, 3, 5, 8)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(5, max(10, 8))

### fits(1, 0, 3, 2, 0, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 3, ?r = 5, ?k = 2, ?c = 0, ?d = 6, ?s = 10

- plan(1, 0, 3, 5)
- plan(2, 0, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 3, 2, 0, 6)

### plan(2, 0, 6, 10)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 0, ?second = 6, ?ready = 10

- job(2, lathe, 2, mill, 4)
- hour(0)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 2 \<= 6
- ?hoursB must be a number
- 10 = 6 + 4

### fits(2, 0, 6, 3, 3, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 3, ?d = 5, ?s = 8

- plan(2, 0, 6, 10)
- plan(3, 3, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 3, 5)

### schedule(10, \[0, 3\], \[0, 6\], \[3, 6\])

Clause 16, line 66:

?a = 0, ?b = 3, ?c = 0, ?d = 6, ?e = 3, ?f = 6, ?r = 5, ?s = 10, ?t = 9, ?ready = 10

- fits(1, 0, 3, 2, 0, 6)
- fits(1, 0, 3, 3, 3, 6)
- fits(2, 0, 6, 3, 3, 6)
- plan(1, 0, 3, 5)
- plan(2, 0, 6, 10)
- plan(3, 3, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(5, max(10, 9))

### fits(2, 0, 6, 3, 3, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 3, ?d = 6, ?s = 9

- plan(2, 0, 6, 10)
- plan(3, 3, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 3, 6)

### schedule(10, \[0, 3\], \[0, 6\], \[4, 6\])

Clause 16, line 66:

?a = 0, ?b = 3, ?c = 0, ?d = 6, ?e = 4, ?f = 6, ?r = 5, ?s = 10, ?t = 9, ?ready = 10

- fits(1, 0, 3, 2, 0, 6)
- fits(1, 0, 3, 3, 4, 6)
- fits(2, 0, 6, 3, 4, 6)
- plan(1, 0, 3, 5)
- plan(2, 0, 6, 10)
- plan(3, 4, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(5, max(10, 9))

### fits(1, 0, 3, 3, 4, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 3, ?r = 5, ?k = 3, ?c = 4, ?d = 6, ?s = 9

- plan(1, 0, 3, 5)
- plan(3, 4, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- not clash(1, 0, 3, 3, 4, 6)

### plan(3, 4, 6, 9)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 4, ?second = 6, ?ready = 9

- job(3, mill, 2, lathe, 3)
- hour(4)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 4 + 2 \<= 6
- ?hoursB must be a number
- 9 = 6 + 3

### fits(2, 0, 6, 3, 4, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 4, ?d = 6, ?s = 9

- plan(2, 0, 6, 10)
- plan(3, 4, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 4, 6)

### schedule(9, \[0, 3\], \[1, 5\], \[3, 5\])

Clause 16, line 66:

?a = 0, ?b = 3, ?c = 1, ?d = 5, ?e = 3, ?f = 5, ?r = 5, ?s = 9, ?t = 8, ?ready = 9

- fits(1, 0, 3, 2, 1, 5)
- fits(1, 0, 3, 3, 3, 5)
- fits(2, 1, 5, 3, 3, 5)
- plan(1, 0, 3, 5)
- plan(2, 1, 5, 9)
- plan(3, 3, 5, 8)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 9 = max(5, max(9, 8))

### fits(1, 0, 3, 2, 1, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 3, ?r = 5, ?k = 2, ?c = 1, ?d = 5, ?s = 9

- plan(1, 0, 3, 5)
- plan(2, 1, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 3, 2, 1, 5)

### plan(2, 1, 5, 9)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 1, ?second = 5, ?ready = 9

- job(2, lathe, 2, mill, 4)
- hour(1)
- hour(5)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 1 + 2 \<= 5
- ?hoursB must be a number
- 9 = 5 + 4

### fits(2, 1, 5, 3, 3, 5)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 5, ?r = 9, ?k = 3, ?c = 3, ?d = 5, ?s = 8

- plan(2, 1, 5, 9)
- plan(3, 3, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 5, 3, 3, 5)

### schedule(9, \[0, 3\], \[1, 5\], \[3, 6\])

Clause 16, line 66:

?a = 0, ?b = 3, ?c = 1, ?d = 5, ?e = 3, ?f = 6, ?r = 5, ?s = 9, ?t = 9, ?ready = 9

- fits(1, 0, 3, 2, 1, 5)
- fits(1, 0, 3, 3, 3, 6)
- fits(2, 1, 5, 3, 3, 6)
- plan(1, 0, 3, 5)
- plan(2, 1, 5, 9)
- plan(3, 3, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 9 = max(5, max(9, 9))

### fits(2, 1, 5, 3, 3, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 5, ?r = 9, ?k = 3, ?c = 3, ?d = 6, ?s = 9

- plan(2, 1, 5, 9)
- plan(3, 3, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 5, 3, 3, 6)

### schedule(10, \[0, 3\], \[1, 6\], \[3, 5\])

Clause 16, line 66:

?a = 0, ?b = 3, ?c = 1, ?d = 6, ?e = 3, ?f = 5, ?r = 5, ?s = 10, ?t = 8, ?ready = 10

- fits(1, 0, 3, 2, 1, 6)
- fits(1, 0, 3, 3, 3, 5)
- fits(2, 1, 6, 3, 3, 5)
- plan(1, 0, 3, 5)
- plan(2, 1, 6, 10)
- plan(3, 3, 5, 8)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(5, max(10, 8))

### fits(1, 0, 3, 2, 1, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 3, ?r = 5, ?k = 2, ?c = 1, ?d = 6, ?s = 10

- plan(1, 0, 3, 5)
- plan(2, 1, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 3, 2, 1, 6)

### plan(2, 1, 6, 10)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 1, ?second = 6, ?ready = 10

- job(2, lathe, 2, mill, 4)
- hour(1)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 1 + 2 \<= 6
- ?hoursB must be a number
- 10 = 6 + 4

### fits(2, 1, 6, 3, 3, 5)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 3, ?d = 5, ?s = 8

- plan(2, 1, 6, 10)
- plan(3, 3, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 3, 5)

### schedule(10, \[0, 3\], \[1, 6\], \[3, 6\])

Clause 16, line 66:

?a = 0, ?b = 3, ?c = 1, ?d = 6, ?e = 3, ?f = 6, ?r = 5, ?s = 10, ?t = 9, ?ready = 10

- fits(1, 0, 3, 2, 1, 6)
- fits(1, 0, 3, 3, 3, 6)
- fits(2, 1, 6, 3, 3, 6)
- plan(1, 0, 3, 5)
- plan(2, 1, 6, 10)
- plan(3, 3, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(5, max(10, 9))

### fits(2, 1, 6, 3, 3, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 3, ?d = 6, ?s = 9

- plan(2, 1, 6, 10)
- plan(3, 3, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 3, 6)

### schedule(10, \[0, 3\], \[1, 6\], \[4, 6\])

Clause 16, line 66:

?a = 0, ?b = 3, ?c = 1, ?d = 6, ?e = 4, ?f = 6, ?r = 5, ?s = 10, ?t = 9, ?ready = 10

- fits(1, 0, 3, 2, 1, 6)
- fits(1, 0, 3, 3, 4, 6)
- fits(2, 1, 6, 3, 4, 6)
- plan(1, 0, 3, 5)
- plan(2, 1, 6, 10)
- plan(3, 4, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(5, max(10, 9))

### fits(2, 1, 6, 3, 4, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 4, ?d = 6, ?s = 9

- plan(2, 1, 6, 10)
- plan(3, 4, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 4, 6)

### schedule(9, \[0, 4\], \[0, 5\], \[3, 6\])

Clause 16, line 66:

?a = 0, ?b = 4, ?c = 0, ?d = 5, ?e = 3, ?f = 6, ?r = 6, ?s = 9, ?t = 9, ?ready = 9

- fits(1, 0, 4, 2, 0, 5)
- fits(1, 0, 4, 3, 3, 6)
- fits(2, 0, 5, 3, 3, 6)
- plan(1, 0, 4, 6)
- plan(2, 0, 5, 9)
- plan(3, 3, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 9 = max(6, max(9, 9))

### fits(1, 0, 4, 2, 0, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 4, ?r = 6, ?k = 2, ?c = 0, ?d = 5, ?s = 9

- plan(1, 0, 4, 6)
- plan(2, 0, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 4, 2, 0, 5)

### plan(1, 0, 4, 6)

Clause 11, line 30:

?job = 1, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?first = 0, ?second = 4, ?ready = 6

- job(1, mill, 3, lathe, 2)
- hour(0)
- hour(4)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 3 \<= 4
- ?hoursB must be a number
- 6 = 4 + 2

### fits(1, 0, 4, 3, 3, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 4, ?r = 6, ?k = 3, ?c = 3, ?d = 6, ?s = 9

- plan(1, 0, 4, 6)
- plan(3, 3, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- not clash(1, 0, 4, 3, 3, 6)

### schedule(10, \[0, 4\], \[0, 6\], \[3, 6\])

Clause 16, line 66:

?a = 0, ?b = 4, ?c = 0, ?d = 6, ?e = 3, ?f = 6, ?r = 6, ?s = 10, ?t = 9, ?ready = 10

- fits(1, 0, 4, 2, 0, 6)
- fits(1, 0, 4, 3, 3, 6)
- fits(2, 0, 6, 3, 3, 6)
- plan(1, 0, 4, 6)
- plan(2, 0, 6, 10)
- plan(3, 3, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(6, max(10, 9))

### fits(1, 0, 4, 2, 0, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 4, ?r = 6, ?k = 2, ?c = 0, ?d = 6, ?s = 10

- plan(1, 0, 4, 6)
- plan(2, 0, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 4, 2, 0, 6)

### schedule(10, \[0, 4\], \[0, 6\], \[4, 6\])

Clause 16, line 66:

?a = 0, ?b = 4, ?c = 0, ?d = 6, ?e = 4, ?f = 6, ?r = 6, ?s = 10, ?t = 9, ?ready = 10

- fits(1, 0, 4, 2, 0, 6)
- fits(1, 0, 4, 3, 4, 6)
- fits(2, 0, 6, 3, 4, 6)
- plan(1, 0, 4, 6)
- plan(2, 0, 6, 10)
- plan(3, 4, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(6, max(10, 9))

### fits(1, 0, 4, 3, 4, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 4, ?r = 6, ?k = 3, ?c = 4, ?d = 6, ?s = 9

- plan(1, 0, 4, 6)
- plan(3, 4, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- not clash(1, 0, 4, 3, 4, 6)

### schedule(9, \[0, 4\], \[1, 5\], \[3, 6\])

Clause 16, line 66:

?a = 0, ?b = 4, ?c = 1, ?d = 5, ?e = 3, ?f = 6, ?r = 6, ?s = 9, ?t = 9, ?ready = 9

- fits(1, 0, 4, 2, 1, 5)
- fits(1, 0, 4, 3, 3, 6)
- fits(2, 1, 5, 3, 3, 6)
- plan(1, 0, 4, 6)
- plan(2, 1, 5, 9)
- plan(3, 3, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 9 = max(6, max(9, 9))

### fits(1, 0, 4, 2, 1, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 4, ?r = 6, ?k = 2, ?c = 1, ?d = 5, ?s = 9

- plan(1, 0, 4, 6)
- plan(2, 1, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 4, 2, 1, 5)

### schedule(10, \[0, 4\], \[1, 6\], \[3, 6\])

Clause 16, line 66:

?a = 0, ?b = 4, ?c = 1, ?d = 6, ?e = 3, ?f = 6, ?r = 6, ?s = 10, ?t = 9, ?ready = 10

- fits(1, 0, 4, 2, 1, 6)
- fits(1, 0, 4, 3, 3, 6)
- fits(2, 1, 6, 3, 3, 6)
- plan(1, 0, 4, 6)
- plan(2, 1, 6, 10)
- plan(3, 3, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(6, max(10, 9))

### fits(1, 0, 4, 2, 1, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 4, ?r = 6, ?k = 2, ?c = 1, ?d = 6, ?s = 10

- plan(1, 0, 4, 6)
- plan(2, 1, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 4, 2, 1, 6)

### schedule(10, \[0, 4\], \[1, 6\], \[4, 6\])

Clause 16, line 66:

?a = 0, ?b = 4, ?c = 1, ?d = 6, ?e = 4, ?f = 6, ?r = 6, ?s = 10, ?t = 9, ?ready = 10

- fits(1, 0, 4, 2, 1, 6)
- fits(1, 0, 4, 3, 4, 6)
- fits(2, 1, 6, 3, 4, 6)
- plan(1, 0, 4, 6)
- plan(2, 1, 6, 10)
- plan(3, 4, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(6, max(10, 9))

### schedule(9, \[0, 4\], \[2, 5\], \[3, 6\])

Clause 16, line 66:

?a = 0, ?b = 4, ?c = 2, ?d = 5, ?e = 3, ?f = 6, ?r = 6, ?s = 9, ?t = 9, ?ready = 9

- fits(1, 0, 4, 2, 2, 5)
- fits(1, 0, 4, 3, 3, 6)
- fits(2, 2, 5, 3, 3, 6)
- plan(1, 0, 4, 6)
- plan(2, 2, 5, 9)
- plan(3, 3, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 9 = max(6, max(9, 9))

### fits(1, 0, 4, 2, 2, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 4, ?r = 6, ?k = 2, ?c = 2, ?d = 5, ?s = 9

- plan(1, 0, 4, 6)
- plan(2, 2, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 4, 2, 2, 5)

### plan(2, 2, 5, 9)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 2, ?second = 5, ?ready = 9

- job(2, lathe, 2, mill, 4)
- hour(2)
- hour(5)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 2 + 2 \<= 5
- ?hoursB must be a number
- 9 = 5 + 4

### fits(2, 2, 5, 3, 3, 6)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 5, ?r = 9, ?k = 3, ?c = 3, ?d = 6, ?s = 9

- plan(2, 2, 5, 9)
- plan(3, 3, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 5, 3, 3, 6)

### schedule(10, \[0, 4\], \[2, 6\], \[3, 6\])

Clause 16, line 66:

?a = 0, ?b = 4, ?c = 2, ?d = 6, ?e = 3, ?f = 6, ?r = 6, ?s = 10, ?t = 9, ?ready = 10

- fits(1, 0, 4, 2, 2, 6)
- fits(1, 0, 4, 3, 3, 6)
- fits(2, 2, 6, 3, 3, 6)
- plan(1, 0, 4, 6)
- plan(2, 2, 6, 10)
- plan(3, 3, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(6, max(10, 9))

### fits(1, 0, 4, 2, 2, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 4, ?r = 6, ?k = 2, ?c = 2, ?d = 6, ?s = 10

- plan(1, 0, 4, 6)
- plan(2, 2, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 4, 2, 2, 6)

### plan(2, 2, 6, 10)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 2, ?second = 6, ?ready = 10

- job(2, lathe, 2, mill, 4)
- hour(2)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 2 + 2 \<= 6
- ?hoursB must be a number
- 10 = 6 + 4

### fits(2, 2, 6, 3, 3, 6)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 6, ?r = 10, ?k = 3, ?c = 3, ?d = 6, ?s = 9

- plan(2, 2, 6, 10)
- plan(3, 3, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 6, 3, 3, 6)

### schedule(10, \[0, 4\], \[2, 6\], \[4, 6\])

Clause 16, line 66:

?a = 0, ?b = 4, ?c = 2, ?d = 6, ?e = 4, ?f = 6, ?r = 6, ?s = 10, ?t = 9, ?ready = 10

- fits(1, 0, 4, 2, 2, 6)
- fits(1, 0, 4, 3, 4, 6)
- fits(2, 2, 6, 3, 4, 6)
- plan(1, 0, 4, 6)
- plan(2, 2, 6, 10)
- plan(3, 4, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(6, max(10, 9))

### fits(2, 2, 6, 3, 4, 6)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 6, ?r = 10, ?k = 3, ?c = 4, ?d = 6, ?s = 9

- plan(2, 2, 6, 10)
- plan(3, 4, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 6, 3, 4, 6)

### schedule(10, \[1, 4\], \[0, 6\], \[4, 6\])

Clause 16, line 66:

?a = 1, ?b = 4, ?c = 0, ?d = 6, ?e = 4, ?f = 6, ?r = 6, ?s = 10, ?t = 9, ?ready = 10

- fits(1, 1, 4, 2, 0, 6)
- fits(1, 1, 4, 3, 4, 6)
- fits(2, 0, 6, 3, 4, 6)
- plan(1, 1, 4, 6)
- plan(2, 0, 6, 10)
- plan(3, 4, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(6, max(10, 9))

### fits(1, 1, 4, 2, 0, 6)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 4, ?r = 6, ?k = 2, ?c = 0, ?d = 6, ?s = 10

- plan(1, 1, 4, 6)
- plan(2, 0, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 4, 2, 0, 6)

### plan(1, 1, 4, 6)

Clause 11, line 30:

?job = 1, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?first = 1, ?second = 4, ?ready = 6

- job(1, mill, 3, lathe, 2)
- hour(1)
- hour(4)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 1 + 3 \<= 4
- ?hoursB must be a number
- 6 = 4 + 2

### fits(1, 1, 4, 3, 4, 6)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 4, ?r = 6, ?k = 3, ?c = 4, ?d = 6, ?s = 9

- plan(1, 1, 4, 6)
- plan(3, 4, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- not clash(1, 1, 4, 3, 4, 6)

### schedule(10, \[1, 4\], \[1, 6\], \[4, 6\])

Clause 16, line 66:

?a = 1, ?b = 4, ?c = 1, ?d = 6, ?e = 4, ?f = 6, ?r = 6, ?s = 10, ?t = 9, ?ready = 10

- fits(1, 1, 4, 2, 1, 6)
- fits(1, 1, 4, 3, 4, 6)
- fits(2, 1, 6, 3, 4, 6)
- plan(1, 1, 4, 6)
- plan(2, 1, 6, 10)
- plan(3, 4, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(6, max(10, 9))

### fits(1, 1, 4, 2, 1, 6)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 4, ?r = 6, ?k = 2, ?c = 1, ?d = 6, ?s = 10

- plan(1, 1, 4, 6)
- plan(2, 1, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 4, 2, 1, 6)

### schedule(10, \[1, 4\], \[2, 6\], \[4, 6\])

Clause 16, line 66:

?a = 1, ?b = 4, ?c = 2, ?d = 6, ?e = 4, ?f = 6, ?r = 6, ?s = 10, ?t = 9, ?ready = 10

- fits(1, 1, 4, 2, 2, 6)
- fits(1, 1, 4, 3, 4, 6)
- fits(2, 2, 6, 3, 4, 6)
- plan(1, 1, 4, 6)
- plan(2, 2, 6, 10)
- plan(3, 4, 6, 9)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(6, max(10, 9))

### fits(1, 1, 4, 2, 2, 6)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 4, ?r = 6, ?k = 2, ?c = 2, ?d = 6, ?s = 10

- plan(1, 1, 4, 6)
- plan(2, 2, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 4, 2, 2, 6)

### schedule(9, \[2, 5\], \[0, 5\], \[0, 2\])

Clause 16, line 66:

?a = 2, ?b = 5, ?c = 0, ?d = 5, ?e = 0, ?f = 2, ?r = 7, ?s = 9, ?t = 5, ?ready = 9

- fits(1, 2, 5, 2, 0, 5)
- fits(1, 2, 5, 3, 0, 2)
- fits(2, 0, 5, 3, 0, 2)
- plan(1, 2, 5, 7)
- plan(2, 0, 5, 9)
- plan(3, 0, 2, 5)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 9 = max(7, max(9, 5))

### fits(1, 2, 5, 2, 0, 5)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 5, ?r = 7, ?k = 2, ?c = 0, ?d = 5, ?s = 9

- plan(1, 2, 5, 7)
- plan(2, 0, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 5, 2, 0, 5)

### plan(1, 2, 5, 7)

Clause 11, line 30:

?job = 1, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?first = 2, ?second = 5, ?ready = 7

- job(1, mill, 3, lathe, 2)
- hour(2)
- hour(5)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 2 + 3 \<= 5
- ?hoursB must be a number
- 7 = 5 + 2

### fits(1, 2, 5, 3, 0, 2)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 5, ?r = 7, ?k = 3, ?c = 0, ?d = 2, ?s = 5

- plan(1, 2, 5, 7)
- plan(3, 0, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- not clash(1, 2, 5, 3, 0, 2)

### plan(3, 0, 2, 5)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 0, ?second = 2, ?ready = 5

- job(3, mill, 2, lathe, 3)
- hour(0)
- hour(2)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 2 \<= 2
- ?hoursB must be a number
- 5 = 2 + 3

### fits(2, 0, 5, 3, 0, 2)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 2, ?s = 5

- plan(2, 0, 5, 9)
- plan(3, 0, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 0, 2)

### schedule(10, \[2, 5\], \[0, 6\], \[0, 2\])

Clause 16, line 66:

?a = 2, ?b = 5, ?c = 0, ?d = 6, ?e = 0, ?f = 2, ?r = 7, ?s = 10, ?t = 5, ?ready = 10

- fits(1, 2, 5, 2, 0, 6)
- fits(1, 2, 5, 3, 0, 2)
- fits(2, 0, 6, 3, 0, 2)
- plan(1, 2, 5, 7)
- plan(2, 0, 6, 10)
- plan(3, 0, 2, 5)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(7, max(10, 5))

### fits(1, 2, 5, 2, 0, 6)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 5, ?r = 7, ?k = 2, ?c = 0, ?d = 6, ?s = 10

- plan(1, 2, 5, 7)
- plan(2, 0, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 5, 2, 0, 6)

### fits(2, 0, 6, 3, 0, 2)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 2, ?s = 5

- plan(2, 0, 6, 10)
- plan(3, 0, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 0, 2)

### schedule(9, \[2, 6\], \[0, 5\], \[0, 2\])

Clause 16, line 66:

?a = 2, ?b = 6, ?c = 0, ?d = 5, ?e = 0, ?f = 2, ?r = 8, ?s = 9, ?t = 5, ?ready = 9

- fits(1, 2, 6, 2, 0, 5)
- fits(1, 2, 6, 3, 0, 2)
- fits(2, 0, 5, 3, 0, 2)
- plan(1, 2, 6, 8)
- plan(2, 0, 5, 9)
- plan(3, 0, 2, 5)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 9 = max(8, max(9, 5))

### fits(1, 2, 6, 2, 0, 5)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 6, ?r = 8, ?k = 2, ?c = 0, ?d = 5, ?s = 9

- plan(1, 2, 6, 8)
- plan(2, 0, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 6, 2, 0, 5)

### plan(1, 2, 6, 8)

Clause 11, line 30:

?job = 1, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?first = 2, ?second = 6, ?ready = 8

- job(1, mill, 3, lathe, 2)
- hour(2)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 2 + 3 \<= 6
- ?hoursB must be a number
- 8 = 6 + 2

### fits(1, 2, 6, 3, 0, 2)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 6, ?r = 8, ?k = 3, ?c = 0, ?d = 2, ?s = 5

- plan(1, 2, 6, 8)
- plan(3, 0, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- not clash(1, 2, 6, 3, 0, 2)

### schedule(9, \[2, 6\], \[0, 5\], \[0, 3\])

Clause 16, line 66:

?a = 2, ?b = 6, ?c = 0, ?d = 5, ?e = 0, ?f = 3, ?r = 8, ?s = 9, ?t = 6, ?ready = 9

- fits(1, 2, 6, 2, 0, 5)
- fits(1, 2, 6, 3, 0, 3)
- fits(2, 0, 5, 3, 0, 3)
- plan(1, 2, 6, 8)
- plan(2, 0, 5, 9)
- plan(3, 0, 3, 6)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 9 = max(8, max(9, 6))

### fits(1, 2, 6, 3, 0, 3)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 6, ?r = 8, ?k = 3, ?c = 0, ?d = 3, ?s = 6

- plan(1, 2, 6, 8)
- plan(3, 0, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- not clash(1, 2, 6, 3, 0, 3)

### plan(3, 0, 3, 6)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 0, ?second = 3, ?ready = 6

- job(3, mill, 2, lathe, 3)
- hour(0)
- hour(3)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 2 \<= 3
- ?hoursB must be a number
- 6 = 3 + 3

### fits(2, 0, 5, 3, 0, 3)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 3, ?s = 6

- plan(2, 0, 5, 9)
- plan(3, 0, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 0, 3)

### schedule(10, \[2, 6\], \[0, 6\], \[0, 2\])

Clause 16, line 66:

?a = 2, ?b = 6, ?c = 0, ?d = 6, ?e = 0, ?f = 2, ?r = 8, ?s = 10, ?t = 5, ?ready = 10

- fits(1, 2, 6, 2, 0, 6)
- fits(1, 2, 6, 3, 0, 2)
- fits(2, 0, 6, 3, 0, 2)
- plan(1, 2, 6, 8)
- plan(2, 0, 6, 10)
- plan(3, 0, 2, 5)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(8, max(10, 5))

### fits(1, 2, 6, 2, 0, 6)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 6, ?r = 8, ?k = 2, ?c = 0, ?d = 6, ?s = 10

- plan(1, 2, 6, 8)
- plan(2, 0, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 6, 2, 0, 6)

### schedule(10, \[2, 6\], \[0, 6\], \[0, 3\])

Clause 16, line 66:

?a = 2, ?b = 6, ?c = 0, ?d = 6, ?e = 0, ?f = 3, ?r = 8, ?s = 10, ?t = 6, ?ready = 10

- fits(1, 2, 6, 2, 0, 6)
- fits(1, 2, 6, 3, 0, 3)
- fits(2, 0, 6, 3, 0, 3)
- plan(1, 2, 6, 8)
- plan(2, 0, 6, 10)
- plan(3, 0, 3, 6)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(8, max(10, 6))

### fits(2, 0, 6, 3, 0, 3)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 3, ?s = 6

- plan(2, 0, 6, 10)
- plan(3, 0, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 0, 3)

### schedule(9, \[2, 6\], \[1, 5\], \[0, 3\])

Clause 16, line 66:

?a = 2, ?b = 6, ?c = 1, ?d = 5, ?e = 0, ?f = 3, ?r = 8, ?s = 9, ?t = 6, ?ready = 9

- fits(1, 2, 6, 2, 1, 5)
- fits(1, 2, 6, 3, 0, 3)
- fits(2, 1, 5, 3, 0, 3)
- plan(1, 2, 6, 8)
- plan(2, 1, 5, 9)
- plan(3, 0, 3, 6)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 9 = max(8, max(9, 6))

### fits(1, 2, 6, 2, 1, 5)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 6, ?r = 8, ?k = 2, ?c = 1, ?d = 5, ?s = 9

- plan(1, 2, 6, 8)
- plan(2, 1, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 6, 2, 1, 5)

### fits(2, 1, 5, 3, 0, 3)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 3, ?s = 6

- plan(2, 1, 5, 9)
- plan(3, 0, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 5, 3, 0, 3)

### schedule(10, \[2, 6\], \[1, 6\], \[0, 3\])

Clause 16, line 66:

?a = 2, ?b = 6, ?c = 1, ?d = 6, ?e = 0, ?f = 3, ?r = 8, ?s = 10, ?t = 6, ?ready = 10

- fits(1, 2, 6, 2, 1, 6)
- fits(1, 2, 6, 3, 0, 3)
- fits(2, 1, 6, 3, 0, 3)
- plan(1, 2, 6, 8)
- plan(2, 1, 6, 10)
- plan(3, 0, 3, 6)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(8, max(10, 6))

### fits(1, 2, 6, 2, 1, 6)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 6, ?r = 8, ?k = 2, ?c = 1, ?d = 6, ?s = 10

- plan(1, 2, 6, 8)
- plan(2, 1, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 6, 2, 1, 6)

### fits(2, 1, 6, 3, 0, 3)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 3, ?s = 6

- plan(2, 1, 6, 10)
- plan(3, 0, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 0, 3)

### schedule(10, \[3, 6\], \[0, 6\], \[0, 2\])

Clause 16, line 66:

?a = 3, ?b = 6, ?c = 0, ?d = 6, ?e = 0, ?f = 2, ?r = 8, ?s = 10, ?t = 5, ?ready = 10

- fits(1, 3, 6, 2, 0, 6)
- fits(1, 3, 6, 3, 0, 2)
- fits(2, 0, 6, 3, 0, 2)
- plan(1, 3, 6, 8)
- plan(2, 0, 6, 10)
- plan(3, 0, 2, 5)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(8, max(10, 5))

### fits(1, 3, 6, 2, 0, 6)

Clause 15, line 59:

?j = 1, ?a = 3, ?b = 6, ?r = 8, ?k = 2, ?c = 0, ?d = 6, ?s = 10

- plan(1, 3, 6, 8)
- plan(2, 0, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 3, 6, 2, 0, 6)

### plan(1, 3, 6, 8)

Clause 11, line 30:

?job = 1, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?first = 3, ?second = 6, ?ready = 8

- job(1, mill, 3, lathe, 2)
- hour(3)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 3 + 3 \<= 6
- ?hoursB must be a number
- 8 = 6 + 2

### fits(1, 3, 6, 3, 0, 2)

Clause 15, line 59:

?j = 1, ?a = 3, ?b = 6, ?r = 8, ?k = 3, ?c = 0, ?d = 2, ?s = 5

- plan(1, 3, 6, 8)
- plan(3, 0, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- not clash(1, 3, 6, 3, 0, 2)

### schedule(10, \[3, 6\], \[0, 6\], \[0, 3\])

Clause 16, line 66:

?a = 3, ?b = 6, ?c = 0, ?d = 6, ?e = 0, ?f = 3, ?r = 8, ?s = 10, ?t = 6, ?ready = 10

- fits(1, 3, 6, 2, 0, 6)
- fits(1, 3, 6, 3, 0, 3)
- fits(2, 0, 6, 3, 0, 3)
- plan(1, 3, 6, 8)
- plan(2, 0, 6, 10)
- plan(3, 0, 3, 6)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(8, max(10, 6))

### fits(1, 3, 6, 3, 0, 3)

Clause 15, line 59:

?j = 1, ?a = 3, ?b = 6, ?r = 8, ?k = 3, ?c = 0, ?d = 3, ?s = 6

- plan(1, 3, 6, 8)
- plan(3, 0, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- not clash(1, 3, 6, 3, 0, 3)

### schedule(10, \[3, 6\], \[0, 6\], \[1, 3\])

Clause 16, line 66:

?a = 3, ?b = 6, ?c = 0, ?d = 6, ?e = 1, ?f = 3, ?r = 8, ?s = 10, ?t = 6, ?ready = 10

- fits(1, 3, 6, 2, 0, 6)
- fits(1, 3, 6, 3, 1, 3)
- fits(2, 0, 6, 3, 1, 3)
- plan(1, 3, 6, 8)
- plan(2, 0, 6, 10)
- plan(3, 1, 3, 6)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(8, max(10, 6))

### fits(1, 3, 6, 3, 1, 3)

Clause 15, line 59:

?j = 1, ?a = 3, ?b = 6, ?r = 8, ?k = 3, ?c = 1, ?d = 3, ?s = 6

- plan(1, 3, 6, 8)
- plan(3, 1, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- not clash(1, 3, 6, 3, 1, 3)

### plan(3, 1, 3, 6)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 1, ?second = 3, ?ready = 6

- job(3, mill, 2, lathe, 3)
- hour(1)
- hour(3)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 1 + 2 \<= 3
- ?hoursB must be a number
- 6 = 3 + 3

### fits(2, 0, 6, 3, 1, 3)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 3, ?s = 6

- plan(2, 0, 6, 10)
- plan(3, 1, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 1, 3)

### schedule(10, \[3, 6\], \[1, 6\], \[0, 3\])

Clause 16, line 66:

?a = 3, ?b = 6, ?c = 1, ?d = 6, ?e = 0, ?f = 3, ?r = 8, ?s = 10, ?t = 6, ?ready = 10

- fits(1, 3, 6, 2, 1, 6)
- fits(1, 3, 6, 3, 0, 3)
- fits(2, 1, 6, 3, 0, 3)
- plan(1, 3, 6, 8)
- plan(2, 1, 6, 10)
- plan(3, 0, 3, 6)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(8, max(10, 6))

### fits(1, 3, 6, 2, 1, 6)

Clause 15, line 59:

?j = 1, ?a = 3, ?b = 6, ?r = 8, ?k = 2, ?c = 1, ?d = 6, ?s = 10

- plan(1, 3, 6, 8)
- plan(2, 1, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 3, 6, 2, 1, 6)

### schedule(10, \[3, 6\], \[1, 6\], \[1, 3\])

Clause 16, line 66:

?a = 3, ?b = 6, ?c = 1, ?d = 6, ?e = 1, ?f = 3, ?r = 8, ?s = 10, ?t = 6, ?ready = 10

- fits(1, 3, 6, 2, 1, 6)
- fits(1, 3, 6, 3, 1, 3)
- fits(2, 1, 6, 3, 1, 3)
- plan(1, 3, 6, 8)
- plan(2, 1, 6, 10)
- plan(3, 1, 3, 6)
- ?r must be a number
- ?s must be a number
- ?t must be a number
- 10 = max(8, max(10, 6))

### fits(2, 1, 6, 3, 1, 3)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 3, ?s = 6

- plan(2, 1, 6, 10)
- plan(3, 1, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 1, 3)

### fits(1, 0, 3, 2, 0, 3)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 3, ?r = 5, ?k = 2, ?c = 0, ?d = 3, ?s = 7

- plan(1, 0, 3, 5)
- plan(2, 0, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 3, 2, 0, 3)

### plan(2, 0, 3, 7)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 0, ?second = 3, ?ready = 7

- job(2, lathe, 2, mill, 4)
- hour(0)
- hour(3)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 2 \<= 3
- ?hoursB must be a number
- 7 = 3 + 4

### fits(1, 0, 3, 2, 0, 4)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 3, ?r = 5, ?k = 2, ?c = 0, ?d = 4, ?s = 8

- plan(1, 0, 3, 5)
- plan(2, 0, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 3, 2, 0, 4)

### plan(2, 0, 4, 8)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 0, ?second = 4, ?ready = 8

- job(2, lathe, 2, mill, 4)
- hour(0)
- hour(4)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 2 \<= 4
- ?hoursB must be a number
- 8 = 4 + 4

### fits(1, 0, 3, 2, 1, 3)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 3, ?r = 5, ?k = 2, ?c = 1, ?d = 3, ?s = 7

- plan(1, 0, 3, 5)
- plan(2, 1, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 3, 2, 1, 3)

### plan(2, 1, 3, 7)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 1, ?second = 3, ?ready = 7

- job(2, lathe, 2, mill, 4)
- hour(1)
- hour(3)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 1 + 2 \<= 3
- ?hoursB must be a number
- 7 = 3 + 4

### fits(1, 0, 3, 2, 1, 4)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 3, ?r = 5, ?k = 2, ?c = 1, ?d = 4, ?s = 8

- plan(1, 0, 3, 5)
- plan(2, 1, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 3, 2, 1, 4)

### plan(2, 1, 4, 8)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 1, ?second = 4, ?ready = 8

- job(2, lathe, 2, mill, 4)
- hour(1)
- hour(4)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 1 + 2 \<= 4
- ?hoursB must be a number
- 8 = 4 + 4

### fits(1, 0, 4, 2, 0, 3)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 4, ?r = 6, ?k = 2, ?c = 0, ?d = 3, ?s = 7

- plan(1, 0, 4, 6)
- plan(2, 0, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 4, 2, 0, 3)

### fits(1, 0, 4, 2, 0, 4)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 4, ?r = 6, ?k = 2, ?c = 0, ?d = 4, ?s = 8

- plan(1, 0, 4, 6)
- plan(2, 0, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 4, 2, 0, 4)

### fits(1, 0, 4, 2, 1, 3)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 4, ?r = 6, ?k = 2, ?c = 1, ?d = 3, ?s = 7

- plan(1, 0, 4, 6)
- plan(2, 1, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 4, 2, 1, 3)

### fits(1, 0, 4, 2, 1, 4)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 4, ?r = 6, ?k = 2, ?c = 1, ?d = 4, ?s = 8

- plan(1, 0, 4, 6)
- plan(2, 1, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 4, 2, 1, 4)

### fits(1, 0, 4, 2, 2, 4)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 4, ?r = 6, ?k = 2, ?c = 2, ?d = 4, ?s = 8

- plan(1, 0, 4, 6)
- plan(2, 2, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 4, 2, 2, 4)

### plan(2, 2, 4, 8)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 2, ?second = 4, ?ready = 8

- job(2, lathe, 2, mill, 4)
- hour(2)
- hour(4)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 2 + 2 \<= 4
- ?hoursB must be a number
- 8 = 4 + 4

### fits(1, 0, 5, 2, 0, 3)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 5, ?r = 7, ?k = 2, ?c = 0, ?d = 3, ?s = 7

- plan(1, 0, 5, 7)
- plan(2, 0, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 5, 2, 0, 3)

### plan(1, 0, 5, 7)

Clause 11, line 30:

?job = 1, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?first = 0, ?second = 5, ?ready = 7

- job(1, mill, 3, lathe, 2)
- hour(0)
- hour(5)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 3 \<= 5
- ?hoursB must be a number
- 7 = 5 + 2

### fits(1, 0, 5, 2, 0, 4)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 5, ?r = 7, ?k = 2, ?c = 0, ?d = 4, ?s = 8

- plan(1, 0, 5, 7)
- plan(2, 0, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 5, 2, 0, 4)

### fits(1, 0, 5, 2, 0, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 5, ?r = 7, ?k = 2, ?c = 0, ?d = 5, ?s = 9

- plan(1, 0, 5, 7)
- plan(2, 0, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 5, 2, 0, 5)

### fits(1, 0, 5, 2, 0, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 5, ?r = 7, ?k = 2, ?c = 0, ?d = 6, ?s = 10

- plan(1, 0, 5, 7)
- plan(2, 0, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 5, 2, 0, 6)

### fits(1, 0, 5, 2, 1, 3)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 5, ?r = 7, ?k = 2, ?c = 1, ?d = 3, ?s = 7

- plan(1, 0, 5, 7)
- plan(2, 1, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 5, 2, 1, 3)

### fits(1, 0, 5, 2, 1, 4)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 5, ?r = 7, ?k = 2, ?c = 1, ?d = 4, ?s = 8

- plan(1, 0, 5, 7)
- plan(2, 1, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 5, 2, 1, 4)

### fits(1, 0, 5, 2, 1, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 5, ?r = 7, ?k = 2, ?c = 1, ?d = 5, ?s = 9

- plan(1, 0, 5, 7)
- plan(2, 1, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 5, 2, 1, 5)

### fits(1, 0, 5, 2, 1, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 5, ?r = 7, ?k = 2, ?c = 1, ?d = 6, ?s = 10

- plan(1, 0, 5, 7)
- plan(2, 1, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 5, 2, 1, 6)

### fits(1, 0, 5, 2, 2, 4)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 5, ?r = 7, ?k = 2, ?c = 2, ?d = 4, ?s = 8

- plan(1, 0, 5, 7)
- plan(2, 2, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 5, 2, 2, 4)

### fits(1, 0, 5, 2, 2, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 5, ?r = 7, ?k = 2, ?c = 2, ?d = 5, ?s = 9

- plan(1, 0, 5, 7)
- plan(2, 2, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 5, 2, 2, 5)

### fits(1, 0, 5, 2, 2, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 5, ?r = 7, ?k = 2, ?c = 2, ?d = 6, ?s = 10

- plan(1, 0, 5, 7)
- plan(2, 2, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 5, 2, 2, 6)

### fits(1, 0, 5, 2, 3, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 5, ?r = 7, ?k = 2, ?c = 3, ?d = 5, ?s = 9

- plan(1, 0, 5, 7)
- plan(2, 3, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 5, 2, 3, 5)

### plan(2, 3, 5, 9)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 3, ?second = 5, ?ready = 9

- job(2, lathe, 2, mill, 4)
- hour(3)
- hour(5)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 3 + 2 \<= 5
- ?hoursB must be a number
- 9 = 5 + 4

### fits(1, 0, 5, 2, 3, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 5, ?r = 7, ?k = 2, ?c = 3, ?d = 6, ?s = 10

- plan(1, 0, 5, 7)
- plan(2, 3, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 5, 2, 3, 6)

### plan(2, 3, 6, 10)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 3, ?second = 6, ?ready = 10

- job(2, lathe, 2, mill, 4)
- hour(3)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 3 + 2 \<= 6
- ?hoursB must be a number
- 10 = 6 + 4

### fits(1, 0, 6, 2, 0, 3)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 0, ?d = 3, ?s = 7

- plan(1, 0, 6, 8)
- plan(2, 0, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 0, 3)

### plan(1, 0, 6, 8)

Clause 11, line 30:

?job = 1, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?first = 0, ?second = 6, ?ready = 8

- job(1, mill, 3, lathe, 2)
- hour(0)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 3 \<= 6
- ?hoursB must be a number
- 8 = 6 + 2

### fits(1, 0, 6, 2, 0, 4)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 0, ?d = 4, ?s = 8

- plan(1, 0, 6, 8)
- plan(2, 0, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 0, 4)

### fits(1, 0, 6, 2, 0, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 0, ?d = 5, ?s = 9

- plan(1, 0, 6, 8)
- plan(2, 0, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 0, 5)

### fits(1, 0, 6, 2, 0, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 0, ?d = 6, ?s = 10

- plan(1, 0, 6, 8)
- plan(2, 0, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 0, 6)

### fits(1, 0, 6, 2, 1, 3)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 1, ?d = 3, ?s = 7

- plan(1, 0, 6, 8)
- plan(2, 1, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 1, 3)

### fits(1, 0, 6, 2, 1, 4)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 1, ?d = 4, ?s = 8

- plan(1, 0, 6, 8)
- plan(2, 1, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 1, 4)

### fits(1, 0, 6, 2, 1, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 1, ?d = 5, ?s = 9

- plan(1, 0, 6, 8)
- plan(2, 1, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 1, 5)

### fits(1, 0, 6, 2, 1, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 1, ?d = 6, ?s = 10

- plan(1, 0, 6, 8)
- plan(2, 1, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 1, 6)

### fits(1, 0, 6, 2, 2, 4)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 2, ?d = 4, ?s = 8

- plan(1, 0, 6, 8)
- plan(2, 2, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 2, 4)

### fits(1, 0, 6, 2, 2, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 2, ?d = 5, ?s = 9

- plan(1, 0, 6, 8)
- plan(2, 2, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 2, 5)

### fits(1, 0, 6, 2, 2, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 2, ?d = 6, ?s = 10

- plan(1, 0, 6, 8)
- plan(2, 2, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 2, 6)

### fits(1, 0, 6, 2, 3, 5)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 3, ?d = 5, ?s = 9

- plan(1, 0, 6, 8)
- plan(2, 3, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 3, 5)

### fits(1, 0, 6, 2, 3, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 3, ?d = 6, ?s = 10

- plan(1, 0, 6, 8)
- plan(2, 3, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 3, 6)

### fits(1, 0, 6, 2, 4, 6)

Clause 15, line 59:

?j = 1, ?a = 0, ?b = 6, ?r = 8, ?k = 2, ?c = 4, ?d = 6, ?s = 10

- plan(1, 0, 6, 8)
- plan(2, 4, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 0, 6, 2, 4, 6)

### plan(2, 4, 6, 10)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 4, ?second = 6, ?ready = 10

- job(2, lathe, 2, mill, 4)
- hour(4)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 4 + 2 \<= 6
- ?hoursB must be a number
- 10 = 6 + 4

### fits(1, 1, 4, 2, 0, 4)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 4, ?r = 6, ?k = 2, ?c = 0, ?d = 4, ?s = 8

- plan(1, 1, 4, 6)
- plan(2, 0, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 4, 2, 0, 4)

### fits(1, 1, 4, 2, 0, 5)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 4, ?r = 6, ?k = 2, ?c = 0, ?d = 5, ?s = 9

- plan(1, 1, 4, 6)
- plan(2, 0, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 4, 2, 0, 5)

### fits(1, 1, 4, 2, 1, 4)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 4, ?r = 6, ?k = 2, ?c = 1, ?d = 4, ?s = 8

- plan(1, 1, 4, 6)
- plan(2, 1, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 4, 2, 1, 4)

### fits(1, 1, 4, 2, 1, 5)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 4, ?r = 6, ?k = 2, ?c = 1, ?d = 5, ?s = 9

- plan(1, 1, 4, 6)
- plan(2, 1, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 4, 2, 1, 5)

### fits(1, 1, 4, 2, 2, 4)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 4, ?r = 6, ?k = 2, ?c = 2, ?d = 4, ?s = 8

- plan(1, 1, 4, 6)
- plan(2, 2, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 4, 2, 2, 4)

### fits(1, 1, 4, 2, 2, 5)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 4, ?r = 6, ?k = 2, ?c = 2, ?d = 5, ?s = 9

- plan(1, 1, 4, 6)
- plan(2, 2, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 4, 2, 2, 5)

### fits(1, 1, 5, 2, 0, 4)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 5, ?r = 7, ?k = 2, ?c = 0, ?d = 4, ?s = 8

- plan(1, 1, 5, 7)
- plan(2, 0, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 5, 2, 0, 4)

### plan(1, 1, 5, 7)

Clause 11, line 30:

?job = 1, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?first = 1, ?second = 5, ?ready = 7

- job(1, mill, 3, lathe, 2)
- hour(1)
- hour(5)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 1 + 3 \<= 5
- ?hoursB must be a number
- 7 = 5 + 2

### fits(1, 1, 5, 2, 0, 5)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 5, ?r = 7, ?k = 2, ?c = 0, ?d = 5, ?s = 9

- plan(1, 1, 5, 7)
- plan(2, 0, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 5, 2, 0, 5)

### fits(1, 1, 5, 2, 0, 6)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 5, ?r = 7, ?k = 2, ?c = 0, ?d = 6, ?s = 10

- plan(1, 1, 5, 7)
- plan(2, 0, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 5, 2, 0, 6)

### fits(1, 1, 5, 2, 1, 4)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 5, ?r = 7, ?k = 2, ?c = 1, ?d = 4, ?s = 8

- plan(1, 1, 5, 7)
- plan(2, 1, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 5, 2, 1, 4)

### fits(1, 1, 5, 2, 1, 5)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 5, ?r = 7, ?k = 2, ?c = 1, ?d = 5, ?s = 9

- plan(1, 1, 5, 7)
- plan(2, 1, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 5, 2, 1, 5)

### fits(1, 1, 5, 2, 1, 6)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 5, ?r = 7, ?k = 2, ?c = 1, ?d = 6, ?s = 10

- plan(1, 1, 5, 7)
- plan(2, 1, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 5, 2, 1, 6)

### fits(1, 1, 5, 2, 2, 4)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 5, ?r = 7, ?k = 2, ?c = 2, ?d = 4, ?s = 8

- plan(1, 1, 5, 7)
- plan(2, 2, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 5, 2, 2, 4)

### fits(1, 1, 5, 2, 2, 5)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 5, ?r = 7, ?k = 2, ?c = 2, ?d = 5, ?s = 9

- plan(1, 1, 5, 7)
- plan(2, 2, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 5, 2, 2, 5)

### fits(1, 1, 5, 2, 2, 6)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 5, ?r = 7, ?k = 2, ?c = 2, ?d = 6, ?s = 10

- plan(1, 1, 5, 7)
- plan(2, 2, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 5, 2, 2, 6)

### fits(1, 1, 5, 2, 3, 5)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 5, ?r = 7, ?k = 2, ?c = 3, ?d = 5, ?s = 9

- plan(1, 1, 5, 7)
- plan(2, 3, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 5, 2, 3, 5)

### fits(1, 1, 5, 2, 3, 6)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 5, ?r = 7, ?k = 2, ?c = 3, ?d = 6, ?s = 10

- plan(1, 1, 5, 7)
- plan(2, 3, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 5, 2, 3, 6)

### fits(1, 1, 6, 2, 0, 4)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 6, ?r = 8, ?k = 2, ?c = 0, ?d = 4, ?s = 8

- plan(1, 1, 6, 8)
- plan(2, 0, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 6, 2, 0, 4)

### plan(1, 1, 6, 8)

Clause 11, line 30:

?job = 1, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?first = 1, ?second = 6, ?ready = 8

- job(1, mill, 3, lathe, 2)
- hour(1)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 1 + 3 \<= 6
- ?hoursB must be a number
- 8 = 6 + 2

### fits(1, 1, 6, 2, 0, 5)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 6, ?r = 8, ?k = 2, ?c = 0, ?d = 5, ?s = 9

- plan(1, 1, 6, 8)
- plan(2, 0, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 6, 2, 0, 5)

### fits(1, 1, 6, 2, 0, 6)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 6, ?r = 8, ?k = 2, ?c = 0, ?d = 6, ?s = 10

- plan(1, 1, 6, 8)
- plan(2, 0, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 6, 2, 0, 6)

### fits(1, 1, 6, 2, 1, 4)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 6, ?r = 8, ?k = 2, ?c = 1, ?d = 4, ?s = 8

- plan(1, 1, 6, 8)
- plan(2, 1, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 6, 2, 1, 4)

### fits(1, 1, 6, 2, 1, 5)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 6, ?r = 8, ?k = 2, ?c = 1, ?d = 5, ?s = 9

- plan(1, 1, 6, 8)
- plan(2, 1, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 6, 2, 1, 5)

### fits(1, 1, 6, 2, 1, 6)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 6, ?r = 8, ?k = 2, ?c = 1, ?d = 6, ?s = 10

- plan(1, 1, 6, 8)
- plan(2, 1, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 6, 2, 1, 6)

### fits(1, 1, 6, 2, 2, 4)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 6, ?r = 8, ?k = 2, ?c = 2, ?d = 4, ?s = 8

- plan(1, 1, 6, 8)
- plan(2, 2, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 6, 2, 2, 4)

### fits(1, 1, 6, 2, 2, 5)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 6, ?r = 8, ?k = 2, ?c = 2, ?d = 5, ?s = 9

- plan(1, 1, 6, 8)
- plan(2, 2, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 6, 2, 2, 5)

### fits(1, 1, 6, 2, 2, 6)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 6, ?r = 8, ?k = 2, ?c = 2, ?d = 6, ?s = 10

- plan(1, 1, 6, 8)
- plan(2, 2, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 6, 2, 2, 6)

### fits(1, 1, 6, 2, 3, 5)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 6, ?r = 8, ?k = 2, ?c = 3, ?d = 5, ?s = 9

- plan(1, 1, 6, 8)
- plan(2, 3, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 6, 2, 3, 5)

### fits(1, 1, 6, 2, 3, 6)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 6, ?r = 8, ?k = 2, ?c = 3, ?d = 6, ?s = 10

- plan(1, 1, 6, 8)
- plan(2, 3, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 6, 2, 3, 6)

### fits(1, 1, 6, 2, 4, 6)

Clause 15, line 59:

?j = 1, ?a = 1, ?b = 6, ?r = 8, ?k = 2, ?c = 4, ?d = 6, ?s = 10

- plan(1, 1, 6, 8)
- plan(2, 4, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 1, 6, 2, 4, 6)

### fits(1, 2, 5, 2, 1, 5)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 5, ?r = 7, ?k = 2, ?c = 1, ?d = 5, ?s = 9

- plan(1, 2, 5, 7)
- plan(2, 1, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 5, 2, 1, 5)

### fits(1, 2, 5, 2, 1, 6)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 5, ?r = 7, ?k = 2, ?c = 1, ?d = 6, ?s = 10

- plan(1, 2, 5, 7)
- plan(2, 1, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 5, 2, 1, 6)

### fits(1, 2, 5, 2, 2, 5)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 5, ?r = 7, ?k = 2, ?c = 2, ?d = 5, ?s = 9

- plan(1, 2, 5, 7)
- plan(2, 2, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 5, 2, 2, 5)

### fits(1, 2, 5, 2, 2, 6)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 5, ?r = 7, ?k = 2, ?c = 2, ?d = 6, ?s = 10

- plan(1, 2, 5, 7)
- plan(2, 2, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 5, 2, 2, 6)

### fits(1, 2, 5, 2, 3, 5)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 5, ?r = 7, ?k = 2, ?c = 3, ?d = 5, ?s = 9

- plan(1, 2, 5, 7)
- plan(2, 3, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 5, 2, 3, 5)

### fits(1, 2, 5, 2, 3, 6)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 5, ?r = 7, ?k = 2, ?c = 3, ?d = 6, ?s = 10

- plan(1, 2, 5, 7)
- plan(2, 3, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 5, 2, 3, 6)

### fits(1, 2, 6, 2, 2, 5)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 6, ?r = 8, ?k = 2, ?c = 2, ?d = 5, ?s = 9

- plan(1, 2, 6, 8)
- plan(2, 2, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 6, 2, 2, 5)

### fits(1, 2, 6, 2, 2, 6)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 6, ?r = 8, ?k = 2, ?c = 2, ?d = 6, ?s = 10

- plan(1, 2, 6, 8)
- plan(2, 2, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 6, 2, 2, 6)

### fits(1, 2, 6, 2, 3, 5)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 6, ?r = 8, ?k = 2, ?c = 3, ?d = 5, ?s = 9

- plan(1, 2, 6, 8)
- plan(2, 3, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 6, 2, 3, 5)

### fits(1, 2, 6, 2, 3, 6)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 6, ?r = 8, ?k = 2, ?c = 3, ?d = 6, ?s = 10

- plan(1, 2, 6, 8)
- plan(2, 3, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 6, 2, 3, 6)

### fits(1, 2, 6, 2, 4, 6)

Clause 15, line 59:

?j = 1, ?a = 2, ?b = 6, ?r = 8, ?k = 2, ?c = 4, ?d = 6, ?s = 10

- plan(1, 2, 6, 8)
- plan(2, 4, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 2, 6, 2, 4, 6)

### fits(1, 3, 6, 2, 2, 6)

Clause 15, line 59:

?j = 1, ?a = 3, ?b = 6, ?r = 8, ?k = 2, ?c = 2, ?d = 6, ?s = 10

- plan(1, 3, 6, 8)
- plan(2, 2, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 3, 6, 2, 2, 6)

### fits(1, 3, 6, 2, 3, 6)

Clause 15, line 59:

?j = 1, ?a = 3, ?b = 6, ?r = 8, ?k = 2, ?c = 3, ?d = 6, ?s = 10

- plan(1, 3, 6, 8)
- plan(2, 3, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 3, 6, 2, 3, 6)

### fits(1, 3, 6, 2, 4, 6)

Clause 15, line 59:

?j = 1, ?a = 3, ?b = 6, ?r = 8, ?k = 2, ?c = 4, ?d = 6, ?s = 10

- plan(1, 3, 6, 8)
- plan(2, 4, 6, 10)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- not clash(1, 3, 6, 2, 4, 6)

### fits(2, 0, 2, 3, 0, 2)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 2, ?r = 6, ?k = 3, ?c = 0, ?d = 2, ?s = 5

- plan(2, 0, 2, 6)
- plan(3, 0, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 2, 3, 0, 2)

### plan(2, 0, 2, 6)

Clause 11, line 30:

?job = 2, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?first = 0, ?second = 2, ?ready = 6

- job(2, lathe, 2, mill, 4)
- hour(0)
- hour(2)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 2 \<= 2
- ?hoursB must be a number
- 6 = 2 + 4

### fits(2, 0, 2, 3, 0, 3)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 2, ?r = 6, ?k = 3, ?c = 0, ?d = 3, ?s = 6

- plan(2, 0, 2, 6)
- plan(3, 0, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 2, 3, 0, 3)

### fits(2, 0, 2, 3, 0, 4)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 2, ?r = 6, ?k = 3, ?c = 0, ?d = 4, ?s = 7

- plan(2, 0, 2, 6)
- plan(3, 0, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 2, 3, 0, 4)

### plan(3, 0, 4, 7)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 0, ?second = 4, ?ready = 7

- job(3, mill, 2, lathe, 3)
- hour(0)
- hour(4)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 2 \<= 4
- ?hoursB must be a number
- 7 = 4 + 3

### fits(2, 0, 2, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 2, ?r = 6, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 0, 2, 6)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 2, 3, 0, 5)

### plan(3, 0, 5, 8)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 0, ?second = 5, ?ready = 8

- job(3, mill, 2, lathe, 3)
- hour(0)
- hour(5)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 2 \<= 5
- ?hoursB must be a number
- 8 = 5 + 3

### fits(2, 0, 2, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 2, ?r = 6, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 0, 2, 6)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 2, 3, 0, 6)

### plan(3, 0, 6, 9)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 0, ?second = 6, ?ready = 9

- job(3, mill, 2, lathe, 3)
- hour(0)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 0 + 2 \<= 6
- ?hoursB must be a number
- 9 = 6 + 3

### fits(2, 0, 3, 3, 0, 2)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 3, ?r = 7, ?k = 3, ?c = 0, ?d = 2, ?s = 5

- plan(2, 0, 3, 7)
- plan(3, 0, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 3, 3, 0, 2)

### fits(2, 0, 3, 3, 0, 3)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 3, ?r = 7, ?k = 3, ?c = 0, ?d = 3, ?s = 6

- plan(2, 0, 3, 7)
- plan(3, 0, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 3, 3, 0, 3)

### fits(2, 0, 3, 3, 0, 4)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 3, ?r = 7, ?k = 3, ?c = 0, ?d = 4, ?s = 7

- plan(2, 0, 3, 7)
- plan(3, 0, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 3, 3, 0, 4)

### fits(2, 0, 3, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 3, ?r = 7, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 0, 3, 7)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 3, 3, 0, 5)

### fits(2, 0, 3, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 3, ?r = 7, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 0, 3, 7)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 3, 3, 0, 6)

### fits(2, 0, 3, 3, 1, 3)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 3, ?r = 7, ?k = 3, ?c = 1, ?d = 3, ?s = 6

- plan(2, 0, 3, 7)
- plan(3, 1, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 3, 3, 1, 3)

### fits(2, 0, 3, 3, 1, 4)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 3, ?r = 7, ?k = 3, ?c = 1, ?d = 4, ?s = 7

- plan(2, 0, 3, 7)
- plan(3, 1, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 3, 3, 1, 4)

### plan(3, 1, 4, 7)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 1, ?second = 4, ?ready = 7

- job(3, mill, 2, lathe, 3)
- hour(1)
- hour(4)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 1 + 2 \<= 4
- ?hoursB must be a number
- 7 = 4 + 3

### fits(2, 0, 3, 3, 1, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 3, ?r = 7, ?k = 3, ?c = 1, ?d = 5, ?s = 8

- plan(2, 0, 3, 7)
- plan(3, 1, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 3, 3, 1, 5)

### plan(3, 1, 5, 8)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 1, ?second = 5, ?ready = 8

- job(3, mill, 2, lathe, 3)
- hour(1)
- hour(5)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 1 + 2 \<= 5
- ?hoursB must be a number
- 8 = 5 + 3

### fits(2, 0, 3, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 3, ?r = 7, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 0, 3, 7)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 3, 3, 1, 6)

### plan(3, 1, 6, 9)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 1, ?second = 6, ?ready = 9

- job(3, mill, 2, lathe, 3)
- hour(1)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 1 + 2 \<= 6
- ?hoursB must be a number
- 9 = 6 + 3

### fits(2, 0, 4, 3, 0, 2)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 4, ?r = 8, ?k = 3, ?c = 0, ?d = 2, ?s = 5

- plan(2, 0, 4, 8)
- plan(3, 0, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 4, 3, 0, 2)

### fits(2, 0, 4, 3, 0, 3)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 4, ?r = 8, ?k = 3, ?c = 0, ?d = 3, ?s = 6

- plan(2, 0, 4, 8)
- plan(3, 0, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 4, 3, 0, 3)

### fits(2, 0, 4, 3, 0, 4)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 4, ?r = 8, ?k = 3, ?c = 0, ?d = 4, ?s = 7

- plan(2, 0, 4, 8)
- plan(3, 0, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 4, 3, 0, 4)

### fits(2, 0, 4, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 4, ?r = 8, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 0, 4, 8)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 4, 3, 0, 5)

### fits(2, 0, 4, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 4, ?r = 8, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 0, 4, 8)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 4, 3, 0, 6)

### fits(2, 0, 4, 3, 1, 3)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 4, ?r = 8, ?k = 3, ?c = 1, ?d = 3, ?s = 6

- plan(2, 0, 4, 8)
- plan(3, 1, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 4, 3, 1, 3)

### fits(2, 0, 4, 3, 1, 4)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 4, ?r = 8, ?k = 3, ?c = 1, ?d = 4, ?s = 7

- plan(2, 0, 4, 8)
- plan(3, 1, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 4, 3, 1, 4)

### fits(2, 0, 4, 3, 1, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 4, ?r = 8, ?k = 3, ?c = 1, ?d = 5, ?s = 8

- plan(2, 0, 4, 8)
- plan(3, 1, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 4, 3, 1, 5)

### fits(2, 0, 4, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 4, ?r = 8, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 0, 4, 8)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 4, 3, 1, 6)

### fits(2, 0, 4, 3, 2, 4)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 4, ?r = 8, ?k = 3, ?c = 2, ?d = 4, ?s = 7

- plan(2, 0, 4, 8)
- plan(3, 2, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 4, 3, 2, 4)

### plan(3, 2, 4, 7)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 2, ?second = 4, ?ready = 7

- job(3, mill, 2, lathe, 3)
- hour(2)
- hour(4)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 2 + 2 \<= 4
- ?hoursB must be a number
- 7 = 4 + 3

### fits(2, 0, 4, 3, 2, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 4, ?r = 8, ?k = 3, ?c = 2, ?d = 5, ?s = 8

- plan(2, 0, 4, 8)
- plan(3, 2, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 4, 3, 2, 5)

### plan(3, 2, 5, 8)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 2, ?second = 5, ?ready = 8

- job(3, mill, 2, lathe, 3)
- hour(2)
- hour(5)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 2 + 2 \<= 5
- ?hoursB must be a number
- 8 = 5 + 3

### fits(2, 0, 4, 3, 2, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 4, ?r = 8, ?k = 3, ?c = 2, ?d = 6, ?s = 9

- plan(2, 0, 4, 8)
- plan(3, 2, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 4, 3, 2, 6)

### plan(3, 2, 6, 9)

Clause 11, line 30:

?job = 3, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?first = 2, ?second = 6, ?ready = 9

- job(3, mill, 2, lathe, 3)
- hour(2)
- hour(6)
- ?first must be a number
- ?hoursA must be a number
- ?second must be a number
- 2 + 2 \<= 6
- ?hoursB must be a number
- 9 = 6 + 3

### fits(2, 0, 5, 3, 0, 4)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 4, ?s = 7

- plan(2, 0, 5, 9)
- plan(3, 0, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 0, 4)

### fits(2, 0, 5, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 0, 5, 9)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 0, 5)

### fits(2, 0, 5, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 0, 5, 9)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 0, 6)

### fits(2, 0, 5, 3, 1, 3)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 1, ?d = 3, ?s = 6

- plan(2, 0, 5, 9)
- plan(3, 1, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 1, 3)

### fits(2, 0, 5, 3, 1, 4)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 1, ?d = 4, ?s = 7

- plan(2, 0, 5, 9)
- plan(3, 1, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 1, 4)

### fits(2, 0, 5, 3, 1, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 1, ?d = 5, ?s = 8

- plan(2, 0, 5, 9)
- plan(3, 1, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 1, 5)

### fits(2, 0, 5, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 0, 5, 9)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 1, 6)

### fits(2, 0, 5, 3, 2, 4)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 2, ?d = 4, ?s = 7

- plan(2, 0, 5, 9)
- plan(3, 2, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 2, 4)

### fits(2, 0, 5, 3, 2, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 2, ?d = 5, ?s = 8

- plan(2, 0, 5, 9)
- plan(3, 2, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 2, 5)

### fits(2, 0, 5, 3, 2, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 5, ?r = 9, ?k = 3, ?c = 2, ?d = 6, ?s = 9

- plan(2, 0, 5, 9)
- plan(3, 2, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 5, 3, 2, 6)

### fits(2, 0, 6, 3, 0, 4)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 4, ?s = 7

- plan(2, 0, 6, 10)
- plan(3, 0, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 0, 4)

### fits(2, 0, 6, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 0, 6, 10)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 0, 5)

### fits(2, 0, 6, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 0, 6, 10)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 0, 6)

### fits(2, 0, 6, 3, 1, 4)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 4, ?s = 7

- plan(2, 0, 6, 10)
- plan(3, 1, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 1, 4)

### fits(2, 0, 6, 3, 1, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 5, ?s = 8

- plan(2, 0, 6, 10)
- plan(3, 1, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 1, 5)

### fits(2, 0, 6, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 0, 6, 10)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 1, 6)

### fits(2, 0, 6, 3, 2, 4)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 2, ?d = 4, ?s = 7

- plan(2, 0, 6, 10)
- plan(3, 2, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 2, 4)

### fits(2, 0, 6, 3, 2, 5)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 2, ?d = 5, ?s = 8

- plan(2, 0, 6, 10)
- plan(3, 2, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 2, 5)

### fits(2, 0, 6, 3, 2, 6)

Clause 15, line 59:

?j = 2, ?a = 0, ?b = 6, ?r = 10, ?k = 3, ?c = 2, ?d = 6, ?s = 9

- plan(2, 0, 6, 10)
- plan(3, 2, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 0, 6, 3, 2, 6)

### fits(2, 1, 3, 3, 0, 3)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 3, ?r = 7, ?k = 3, ?c = 0, ?d = 3, ?s = 6

- plan(2, 1, 3, 7)
- plan(3, 0, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 3, 3, 0, 3)

### fits(2, 1, 3, 3, 0, 4)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 3, ?r = 7, ?k = 3, ?c = 0, ?d = 4, ?s = 7

- plan(2, 1, 3, 7)
- plan(3, 0, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 3, 3, 0, 4)

### fits(2, 1, 3, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 3, ?r = 7, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 1, 3, 7)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 3, 3, 0, 5)

### fits(2, 1, 3, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 3, ?r = 7, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 1, 3, 7)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 3, 3, 0, 6)

### fits(2, 1, 3, 3, 1, 3)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 3, ?r = 7, ?k = 3, ?c = 1, ?d = 3, ?s = 6

- plan(2, 1, 3, 7)
- plan(3, 1, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 3, 3, 1, 3)

### fits(2, 1, 3, 3, 1, 4)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 3, ?r = 7, ?k = 3, ?c = 1, ?d = 4, ?s = 7

- plan(2, 1, 3, 7)
- plan(3, 1, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 3, 3, 1, 4)

### fits(2, 1, 3, 3, 1, 5)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 3, ?r = 7, ?k = 3, ?c = 1, ?d = 5, ?s = 8

- plan(2, 1, 3, 7)
- plan(3, 1, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 3, 3, 1, 5)

### fits(2, 1, 3, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 3, ?r = 7, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 1, 3, 7)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 3, 3, 1, 6)

### fits(2, 1, 4, 3, 0, 3)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 4, ?r = 8, ?k = 3, ?c = 0, ?d = 3, ?s = 6

- plan(2, 1, 4, 8)
- plan(3, 0, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 4, 3, 0, 3)

### fits(2, 1, 4, 3, 0, 4)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 4, ?r = 8, ?k = 3, ?c = 0, ?d = 4, ?s = 7

- plan(2, 1, 4, 8)
- plan(3, 0, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 4, 3, 0, 4)

### fits(2, 1, 4, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 4, ?r = 8, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 1, 4, 8)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 4, 3, 0, 5)

### fits(2, 1, 4, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 4, ?r = 8, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 1, 4, 8)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 4, 3, 0, 6)

### fits(2, 1, 4, 3, 1, 3)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 4, ?r = 8, ?k = 3, ?c = 1, ?d = 3, ?s = 6

- plan(2, 1, 4, 8)
- plan(3, 1, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 4, 3, 1, 3)

### fits(2, 1, 4, 3, 1, 4)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 4, ?r = 8, ?k = 3, ?c = 1, ?d = 4, ?s = 7

- plan(2, 1, 4, 8)
- plan(3, 1, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 4, 3, 1, 4)

### fits(2, 1, 4, 3, 1, 5)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 4, ?r = 8, ?k = 3, ?c = 1, ?d = 5, ?s = 8

- plan(2, 1, 4, 8)
- plan(3, 1, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 4, 3, 1, 5)

### fits(2, 1, 4, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 4, ?r = 8, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 1, 4, 8)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 4, 3, 1, 6)

### fits(2, 1, 4, 3, 2, 4)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 4, ?r = 8, ?k = 3, ?c = 2, ?d = 4, ?s = 7

- plan(2, 1, 4, 8)
- plan(3, 2, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 4, 3, 2, 4)

### fits(2, 1, 4, 3, 2, 5)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 4, ?r = 8, ?k = 3, ?c = 2, ?d = 5, ?s = 8

- plan(2, 1, 4, 8)
- plan(3, 2, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 4, 3, 2, 5)

### fits(2, 1, 4, 3, 2, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 4, ?r = 8, ?k = 3, ?c = 2, ?d = 6, ?s = 9

- plan(2, 1, 4, 8)
- plan(3, 2, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 4, 3, 2, 6)

### fits(2, 1, 5, 3, 0, 4)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 4, ?s = 7

- plan(2, 1, 5, 9)
- plan(3, 0, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 5, 3, 0, 4)

### fits(2, 1, 5, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 1, 5, 9)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 5, 3, 0, 5)

### fits(2, 1, 5, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 1, 5, 9)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 5, 3, 0, 6)

### fits(2, 1, 5, 3, 1, 3)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 5, ?r = 9, ?k = 3, ?c = 1, ?d = 3, ?s = 6

- plan(2, 1, 5, 9)
- plan(3, 1, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 5, 3, 1, 3)

### fits(2, 1, 5, 3, 1, 4)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 5, ?r = 9, ?k = 3, ?c = 1, ?d = 4, ?s = 7

- plan(2, 1, 5, 9)
- plan(3, 1, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 5, 3, 1, 4)

### fits(2, 1, 5, 3, 1, 5)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 5, ?r = 9, ?k = 3, ?c = 1, ?d = 5, ?s = 8

- plan(2, 1, 5, 9)
- plan(3, 1, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 5, 3, 1, 5)

### fits(2, 1, 5, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 5, ?r = 9, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 1, 5, 9)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 5, 3, 1, 6)

### fits(2, 1, 5, 3, 2, 4)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 5, ?r = 9, ?k = 3, ?c = 2, ?d = 4, ?s = 7

- plan(2, 1, 5, 9)
- plan(3, 2, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 5, 3, 2, 4)

### fits(2, 1, 5, 3, 2, 5)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 5, ?r = 9, ?k = 3, ?c = 2, ?d = 5, ?s = 8

- plan(2, 1, 5, 9)
- plan(3, 2, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 5, 3, 2, 5)

### fits(2, 1, 5, 3, 2, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 5, ?r = 9, ?k = 3, ?c = 2, ?d = 6, ?s = 9

- plan(2, 1, 5, 9)
- plan(3, 2, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 5, 3, 2, 6)

### fits(2, 1, 6, 3, 0, 4)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 4, ?s = 7

- plan(2, 1, 6, 10)
- plan(3, 0, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 0, 4)

### fits(2, 1, 6, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 1, 6, 10)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 0, 5)

### fits(2, 1, 6, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 1, 6, 10)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 0, 6)

### fits(2, 1, 6, 3, 1, 4)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 4, ?s = 7

- plan(2, 1, 6, 10)
- plan(3, 1, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 1, 4)

### fits(2, 1, 6, 3, 1, 5)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 5, ?s = 8

- plan(2, 1, 6, 10)
- plan(3, 1, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 1, 5)

### fits(2, 1, 6, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 1, 6, 10)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 1, 6)

### fits(2, 1, 6, 3, 2, 4)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 2, ?d = 4, ?s = 7

- plan(2, 1, 6, 10)
- plan(3, 2, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 2, 4)

### fits(2, 1, 6, 3, 2, 5)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 2, ?d = 5, ?s = 8

- plan(2, 1, 6, 10)
- plan(3, 2, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 2, 5)

### fits(2, 1, 6, 3, 2, 6)

Clause 15, line 59:

?j = 2, ?a = 1, ?b = 6, ?r = 10, ?k = 3, ?c = 2, ?d = 6, ?s = 9

- plan(2, 1, 6, 10)
- plan(3, 2, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 1, 6, 3, 2, 6)

### fits(2, 2, 4, 3, 0, 4)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 4, ?r = 8, ?k = 3, ?c = 0, ?d = 4, ?s = 7

- plan(2, 2, 4, 8)
- plan(3, 0, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 4, 3, 0, 4)

### fits(2, 2, 4, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 4, ?r = 8, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 2, 4, 8)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 4, 3, 0, 5)

### fits(2, 2, 4, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 4, ?r = 8, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 2, 4, 8)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 4, 3, 0, 6)

### fits(2, 2, 4, 3, 1, 4)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 4, ?r = 8, ?k = 3, ?c = 1, ?d = 4, ?s = 7

- plan(2, 2, 4, 8)
- plan(3, 1, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 4, 3, 1, 4)

### fits(2, 2, 4, 3, 1, 5)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 4, ?r = 8, ?k = 3, ?c = 1, ?d = 5, ?s = 8

- plan(2, 2, 4, 8)
- plan(3, 1, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 4, 3, 1, 5)

### fits(2, 2, 4, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 4, ?r = 8, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 2, 4, 8)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 4, 3, 1, 6)

### fits(2, 2, 4, 3, 2, 4)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 4, ?r = 8, ?k = 3, ?c = 2, ?d = 4, ?s = 7

- plan(2, 2, 4, 8)
- plan(3, 2, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 4, 3, 2, 4)

### fits(2, 2, 4, 3, 2, 5)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 4, ?r = 8, ?k = 3, ?c = 2, ?d = 5, ?s = 8

- plan(2, 2, 4, 8)
- plan(3, 2, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 4, 3, 2, 5)

### fits(2, 2, 4, 3, 2, 6)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 4, ?r = 8, ?k = 3, ?c = 2, ?d = 6, ?s = 9

- plan(2, 2, 4, 8)
- plan(3, 2, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 4, 3, 2, 6)

### fits(2, 2, 5, 3, 0, 4)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 4, ?s = 7

- plan(2, 2, 5, 9)
- plan(3, 0, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 5, 3, 0, 4)

### fits(2, 2, 5, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 2, 5, 9)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 5, 3, 0, 5)

### fits(2, 2, 5, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 2, 5, 9)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 5, 3, 0, 6)

### fits(2, 2, 5, 3, 1, 4)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 5, ?r = 9, ?k = 3, ?c = 1, ?d = 4, ?s = 7

- plan(2, 2, 5, 9)
- plan(3, 1, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 5, 3, 1, 4)

### fits(2, 2, 5, 3, 1, 5)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 5, ?r = 9, ?k = 3, ?c = 1, ?d = 5, ?s = 8

- plan(2, 2, 5, 9)
- plan(3, 1, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 5, 3, 1, 5)

### fits(2, 2, 5, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 5, ?r = 9, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 2, 5, 9)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 5, 3, 1, 6)

### fits(2, 2, 5, 3, 2, 4)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 5, ?r = 9, ?k = 3, ?c = 2, ?d = 4, ?s = 7

- plan(2, 2, 5, 9)
- plan(3, 2, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 5, 3, 2, 4)

### fits(2, 2, 5, 3, 2, 5)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 5, ?r = 9, ?k = 3, ?c = 2, ?d = 5, ?s = 8

- plan(2, 2, 5, 9)
- plan(3, 2, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 5, 3, 2, 5)

### fits(2, 2, 5, 3, 2, 6)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 5, ?r = 9, ?k = 3, ?c = 2, ?d = 6, ?s = 9

- plan(2, 2, 5, 9)
- plan(3, 2, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 5, 3, 2, 6)

### fits(2, 2, 5, 3, 3, 5)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 5, ?r = 9, ?k = 3, ?c = 3, ?d = 5, ?s = 8

- plan(2, 2, 5, 9)
- plan(3, 3, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 5, 3, 3, 5)

### fits(2, 2, 6, 3, 0, 4)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 4, ?s = 7

- plan(2, 2, 6, 10)
- plan(3, 0, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 6, 3, 0, 4)

### fits(2, 2, 6, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 2, 6, 10)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 6, 3, 0, 5)

### fits(2, 2, 6, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 2, 6, 10)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 6, 3, 0, 6)

### fits(2, 2, 6, 3, 1, 4)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 4, ?s = 7

- plan(2, 2, 6, 10)
- plan(3, 1, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 6, 3, 1, 4)

### fits(2, 2, 6, 3, 1, 5)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 5, ?s = 8

- plan(2, 2, 6, 10)
- plan(3, 1, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 6, 3, 1, 5)

### fits(2, 2, 6, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 2, 6, 10)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 6, 3, 1, 6)

### fits(2, 2, 6, 3, 2, 4)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 6, ?r = 10, ?k = 3, ?c = 2, ?d = 4, ?s = 7

- plan(2, 2, 6, 10)
- plan(3, 2, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 6, 3, 2, 4)

### fits(2, 2, 6, 3, 2, 5)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 6, ?r = 10, ?k = 3, ?c = 2, ?d = 5, ?s = 8

- plan(2, 2, 6, 10)
- plan(3, 2, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 6, 3, 2, 5)

### fits(2, 2, 6, 3, 2, 6)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 6, ?r = 10, ?k = 3, ?c = 2, ?d = 6, ?s = 9

- plan(2, 2, 6, 10)
- plan(3, 2, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 6, 3, 2, 6)

### fits(2, 2, 6, 3, 3, 5)

Clause 15, line 59:

?j = 2, ?a = 2, ?b = 6, ?r = 10, ?k = 3, ?c = 3, ?d = 5, ?s = 8

- plan(2, 2, 6, 10)
- plan(3, 3, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 2, 6, 3, 3, 5)

### fits(2, 3, 5, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 3, 5, 9)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 5, 3, 0, 5)

### fits(2, 3, 5, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 5, ?r = 9, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 3, 5, 9)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 5, 3, 0, 6)

### fits(2, 3, 5, 3, 1, 5)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 5, ?r = 9, ?k = 3, ?c = 1, ?d = 5, ?s = 8

- plan(2, 3, 5, 9)
- plan(3, 1, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 5, 3, 1, 5)

### fits(2, 3, 5, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 5, ?r = 9, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 3, 5, 9)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 5, 3, 1, 6)

### fits(2, 3, 5, 3, 2, 5)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 5, ?r = 9, ?k = 3, ?c = 2, ?d = 5, ?s = 8

- plan(2, 3, 5, 9)
- plan(3, 2, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 5, 3, 2, 5)

### fits(2, 3, 5, 3, 2, 6)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 5, ?r = 9, ?k = 3, ?c = 2, ?d = 6, ?s = 9

- plan(2, 3, 5, 9)
- plan(3, 2, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 5, 3, 2, 6)

### fits(2, 3, 5, 3, 3, 5)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 5, ?r = 9, ?k = 3, ?c = 3, ?d = 5, ?s = 8

- plan(2, 3, 5, 9)
- plan(3, 3, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 5, 3, 3, 5)

### fits(2, 3, 5, 3, 3, 6)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 5, ?r = 9, ?k = 3, ?c = 3, ?d = 6, ?s = 9

- plan(2, 3, 5, 9)
- plan(3, 3, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 5, 3, 3, 6)

### fits(2, 3, 6, 3, 0, 5)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 5, ?s = 8

- plan(2, 3, 6, 10)
- plan(3, 0, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 6, 3, 0, 5)

### fits(2, 3, 6, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 3, 6, 10)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 6, 3, 0, 6)

### fits(2, 3, 6, 3, 1, 5)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 5, ?s = 8

- plan(2, 3, 6, 10)
- plan(3, 1, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 6, 3, 1, 5)

### fits(2, 3, 6, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 3, 6, 10)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 6, 3, 1, 6)

### fits(2, 3, 6, 3, 2, 5)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 6, ?r = 10, ?k = 3, ?c = 2, ?d = 5, ?s = 8

- plan(2, 3, 6, 10)
- plan(3, 2, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 6, 3, 2, 5)

### fits(2, 3, 6, 3, 2, 6)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 6, ?r = 10, ?k = 3, ?c = 2, ?d = 6, ?s = 9

- plan(2, 3, 6, 10)
- plan(3, 2, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 6, 3, 2, 6)

### fits(2, 3, 6, 3, 3, 5)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 6, ?r = 10, ?k = 3, ?c = 3, ?d = 5, ?s = 8

- plan(2, 3, 6, 10)
- plan(3, 3, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 6, 3, 3, 5)

### fits(2, 3, 6, 3, 3, 6)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 6, ?r = 10, ?k = 3, ?c = 3, ?d = 6, ?s = 9

- plan(2, 3, 6, 10)
- plan(3, 3, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 6, 3, 3, 6)

### fits(2, 3, 6, 3, 4, 6)

Clause 15, line 59:

?j = 2, ?a = 3, ?b = 6, ?r = 10, ?k = 3, ?c = 4, ?d = 6, ?s = 9

- plan(2, 3, 6, 10)
- plan(3, 4, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 3, 6, 3, 4, 6)

### fits(2, 4, 6, 3, 0, 6)

Clause 15, line 59:

?j = 2, ?a = 4, ?b = 6, ?r = 10, ?k = 3, ?c = 0, ?d = 6, ?s = 9

- plan(2, 4, 6, 10)
- plan(3, 0, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 4, 6, 3, 0, 6)

### fits(2, 4, 6, 3, 1, 6)

Clause 15, line 59:

?j = 2, ?a = 4, ?b = 6, ?r = 10, ?k = 3, ?c = 1, ?d = 6, ?s = 9

- plan(2, 4, 6, 10)
- plan(3, 1, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 4, 6, 3, 1, 6)

### fits(2, 4, 6, 3, 2, 6)

Clause 15, line 59:

?j = 2, ?a = 4, ?b = 6, ?r = 10, ?k = 3, ?c = 2, ?d = 6, ?s = 9

- plan(2, 4, 6, 10)
- plan(3, 2, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 4, 6, 3, 2, 6)

### fits(2, 4, 6, 3, 3, 6)

Clause 15, line 59:

?j = 2, ?a = 4, ?b = 6, ?r = 10, ?k = 3, ?c = 3, ?d = 6, ?s = 9

- plan(2, 4, 6, 10)
- plan(3, 3, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 4, 6, 3, 3, 6)

### fits(2, 4, 6, 3, 4, 6)

Clause 15, line 59:

?j = 2, ?a = 4, ?b = 6, ?r = 10, ?k = 3, ?c = 4, ?d = 6, ?s = 9

- plan(2, 4, 6, 10)
- plan(3, 4, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- not clash(2, 4, 6, 3, 4, 6)

### clash(1, 0, 3, 3, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 2, ?start = 0, ?end = 2

- busy(1, 0, 3, mill, 0, 3)
- busy(3, 0, 2, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### busy(1, 0, 3, mill, 0, 3)

Clause 12, line 40:

?job = 1, ?first = 0, ?second = 3, ?ready = 5, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?end = 3

- plan(1, 0, 3, 5)
- job(1, mill, 3, lathe, 2)
- ?first must be a number
- ?hoursA must be a number
- 3 = 0 + 3

### busy(3, 0, 2, mill, 0, 2)

Clause 12, line 40:

?job = 3, ?first = 0, ?second = 2, ?ready = 5, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 2

- plan(3, 0, 2, 5)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 2 = 0 + 2

### clash(1, 0, 3, 3, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 3, ?start = 0, ?end = 2

- busy(1, 0, 3, mill, 0, 3)
- busy(3, 0, 3, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### busy(3, 0, 3, mill, 0, 2)

Clause 12, line 40:

?job = 3, ?first = 0, ?second = 3, ?ready = 6, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 2

- plan(3, 0, 3, 6)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 2 = 0 + 2

### clash(1, 0, 3, 3, 0, 4)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 4, ?start = 0, ?end = 2

- busy(1, 0, 3, mill, 0, 3)
- busy(3, 0, 4, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### busy(3, 0, 4, mill, 0, 2)

Clause 12, line 40:

?job = 3, ?first = 0, ?second = 4, ?ready = 7, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 2

- plan(3, 0, 4, 7)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 2 = 0 + 2

### clash(1, 0, 3, 3, 0, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 5, ?start = 0, ?end = 2

- busy(1, 0, 3, mill, 0, 3)
- busy(3, 0, 5, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### busy(3, 0, 5, mill, 0, 2)

Clause 12, line 40:

?job = 3, ?first = 0, ?second = 5, ?ready = 8, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 2

- plan(3, 0, 5, 8)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 2 = 0 + 2

### clash(1, 0, 3, 3, 0, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 6, ?start = 0, ?end = 2

- busy(1, 0, 3, mill, 0, 3)
- busy(3, 0, 6, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### busy(3, 0, 6, mill, 0, 2)

Clause 12, line 40:

?job = 3, ?first = 0, ?second = 6, ?ready = 9, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 2

- plan(3, 0, 6, 9)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 2 = 0 + 2

### clash(1, 0, 3, 3, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 3, ?start = 1, ?end = 3

- busy(1, 0, 3, mill, 0, 3)
- busy(3, 1, 3, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### busy(3, 1, 3, mill, 1, 3)

Clause 12, line 40:

?job = 3, ?first = 1, ?second = 3, ?ready = 6, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 3

- plan(3, 1, 3, 6)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 3 = 1 + 2

### clash(1, 0, 3, 3, 1, 4)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 4, ?start = 1, ?end = 3

- busy(1, 0, 3, mill, 0, 3)
- busy(3, 1, 4, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### busy(3, 1, 4, mill, 1, 3)

Clause 12, line 40:

?job = 3, ?first = 1, ?second = 4, ?ready = 7, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 3

- plan(3, 1, 4, 7)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 3 = 1 + 2

### clash(1, 0, 3, 3, 1, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 5, ?start = 1, ?end = 3

- busy(1, 0, 3, mill, 0, 3)
- busy(3, 1, 5, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### busy(3, 1, 5, mill, 1, 3)

Clause 12, line 40:

?job = 3, ?first = 1, ?second = 5, ?ready = 8, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 3

- plan(3, 1, 5, 8)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 3 = 1 + 2

### clash(1, 0, 3, 3, 1, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 6, ?start = 1, ?end = 3

- busy(1, 0, 3, mill, 0, 3)
- busy(3, 1, 6, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### busy(3, 1, 6, mill, 1, 3)

Clause 12, line 40:

?job = 3, ?first = 1, ?second = 6, ?ready = 9, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 3

- plan(3, 1, 6, 9)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 3 = 1 + 2

### clash(1, 0, 3, 3, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(1, 0, 3, mill, 0, 3)
- busy(3, 2, 4, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### busy(3, 2, 4, mill, 2, 4)

Clause 12, line 40:

?job = 3, ?first = 2, ?second = 4, ?ready = 7, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 4

- plan(3, 2, 4, 7)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 4 = 2 + 2

### clash(1, 0, 3, 3, 2, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(1, 0, 3, mill, 0, 3)
- busy(3, 2, 5, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### busy(3, 2, 5, mill, 2, 4)

Clause 12, line 40:

?job = 3, ?first = 2, ?second = 5, ?ready = 8, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 4

- plan(3, 2, 5, 8)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 4 = 2 + 2

### clash(1, 0, 3, 3, 2, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(1, 0, 3, mill, 0, 3)
- busy(3, 2, 6, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### busy(3, 2, 6, mill, 2, 4)

Clause 12, line 40:

?job = 3, ?first = 2, ?second = 6, ?ready = 9, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 4

- plan(3, 2, 6, 9)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 4 = 2 + 2

### clash(1, 0, 3, 2, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = mill, ?from = 0, ?until = 3, ?k = 2, ?c = 0, ?d = 2, ?start = 2, ?end = 6

- busy(1, 0, 3, mill, 0, 3)
- busy(2, 0, 2, mill, 2, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### busy(2, 0, 2, mill, 2, 6)

Clause 13, line 46:

?job = 2, ?first = 0, ?second = 2, ?ready = 6, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 0, 2, 6)
- job(2, lathe, 2, mill, 4)

### clash(1, 0, 4, 3, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 2, ?start = 0, ?end = 2

- busy(1, 0, 4, mill, 0, 3)
- busy(3, 0, 2, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### busy(1, 0, 4, mill, 0, 3)

Clause 12, line 40:

?job = 1, ?first = 0, ?second = 4, ?ready = 6, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?end = 3

- plan(1, 0, 4, 6)
- job(1, mill, 3, lathe, 2)
- ?first must be a number
- ?hoursA must be a number
- 3 = 0 + 3

### clash(1, 0, 4, 3, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 3, ?start = 0, ?end = 2

- busy(1, 0, 4, mill, 0, 3)
- busy(3, 0, 3, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### clash(1, 0, 4, 3, 0, 4)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 4, ?start = 0, ?end = 2

- busy(1, 0, 4, mill, 0, 3)
- busy(3, 0, 4, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### clash(1, 0, 4, 3, 0, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 5, ?start = 0, ?end = 2

- busy(1, 0, 4, mill, 0, 3)
- busy(3, 0, 5, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### clash(1, 0, 4, 3, 0, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 6, ?start = 0, ?end = 2

- busy(1, 0, 4, mill, 0, 3)
- busy(3, 0, 6, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### clash(1, 0, 4, 3, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 3, ?start = 1, ?end = 3

- busy(1, 0, 4, mill, 0, 3)
- busy(3, 1, 3, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### clash(1, 0, 4, 3, 1, 4)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 4, ?start = 1, ?end = 3

- busy(1, 0, 4, mill, 0, 3)
- busy(3, 1, 4, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### clash(1, 0, 4, 3, 1, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 5, ?start = 1, ?end = 3

- busy(1, 0, 4, mill, 0, 3)
- busy(3, 1, 5, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### clash(1, 0, 4, 3, 1, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 6, ?start = 1, ?end = 3

- busy(1, 0, 4, mill, 0, 3)
- busy(3, 1, 6, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### clash(1, 0, 4, 3, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(1, 0, 4, mill, 0, 3)
- busy(3, 2, 4, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### clash(1, 0, 4, 3, 2, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(1, 0, 4, mill, 0, 3)
- busy(3, 2, 5, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### clash(1, 0, 4, 3, 2, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(1, 0, 4, mill, 0, 3)
- busy(3, 2, 6, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### clash(1, 0, 4, 2, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = mill, ?from = 0, ?until = 3, ?k = 2, ?c = 0, ?d = 2, ?start = 2, ?end = 6

- busy(1, 0, 4, mill, 0, 3)
- busy(2, 0, 2, mill, 2, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### clash(1, 0, 5, 3, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 2, ?start = 0, ?end = 2

- busy(1, 0, 5, mill, 0, 3)
- busy(3, 0, 2, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### busy(1, 0, 5, mill, 0, 3)

Clause 12, line 40:

?job = 1, ?first = 0, ?second = 5, ?ready = 7, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?end = 3

- plan(1, 0, 5, 7)
- job(1, mill, 3, lathe, 2)
- ?first must be a number
- ?hoursA must be a number
- 3 = 0 + 3

### clash(1, 0, 5, 3, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 3, ?start = 0, ?end = 2

- busy(1, 0, 5, mill, 0, 3)
- busy(3, 0, 3, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### clash(1, 0, 5, 3, 0, 4)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 4, ?start = 0, ?end = 2

- busy(1, 0, 5, mill, 0, 3)
- busy(3, 0, 4, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### clash(1, 0, 5, 3, 0, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 5, ?start = 0, ?end = 2

- busy(1, 0, 5, mill, 0, 3)
- busy(3, 0, 5, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### clash(1, 0, 5, 3, 0, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 6, ?start = 0, ?end = 2

- busy(1, 0, 5, mill, 0, 3)
- busy(3, 0, 6, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### clash(1, 0, 5, 3, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 3, ?start = 1, ?end = 3

- busy(1, 0, 5, mill, 0, 3)
- busy(3, 1, 3, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### clash(1, 0, 5, 3, 1, 4)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 4, ?start = 1, ?end = 3

- busy(1, 0, 5, mill, 0, 3)
- busy(3, 1, 4, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### clash(1, 0, 5, 3, 1, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 5, ?start = 1, ?end = 3

- busy(1, 0, 5, mill, 0, 3)
- busy(3, 1, 5, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### clash(1, 0, 5, 3, 1, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 6, ?start = 1, ?end = 3

- busy(1, 0, 5, mill, 0, 3)
- busy(3, 1, 6, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### clash(1, 0, 5, 3, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(1, 0, 5, mill, 0, 3)
- busy(3, 2, 4, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### clash(1, 0, 5, 3, 2, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(1, 0, 5, mill, 0, 3)
- busy(3, 2, 5, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### clash(1, 0, 5, 3, 2, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(1, 0, 5, mill, 0, 3)
- busy(3, 2, 6, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### clash(1, 0, 5, 2, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = mill, ?from = 0, ?until = 3, ?k = 2, ?c = 0, ?d = 2, ?start = 2, ?end = 6

- busy(1, 0, 5, mill, 0, 3)
- busy(2, 0, 2, mill, 2, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### clash(1, 0, 6, 3, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 2, ?start = 0, ?end = 2

- busy(1, 0, 6, mill, 0, 3)
- busy(3, 0, 2, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### busy(1, 0, 6, mill, 0, 3)

Clause 12, line 40:

?job = 1, ?first = 0, ?second = 6, ?ready = 8, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?end = 3

- plan(1, 0, 6, 8)
- job(1, mill, 3, lathe, 2)
- ?first must be a number
- ?hoursA must be a number
- 3 = 0 + 3

### clash(1, 0, 6, 3, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 3, ?start = 0, ?end = 2

- busy(1, 0, 6, mill, 0, 3)
- busy(3, 0, 3, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### clash(1, 0, 6, 3, 0, 4)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 4, ?start = 0, ?end = 2

- busy(1, 0, 6, mill, 0, 3)
- busy(3, 0, 4, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### clash(1, 0, 6, 3, 0, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 5, ?start = 0, ?end = 2

- busy(1, 0, 6, mill, 0, 3)
- busy(3, 0, 5, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### clash(1, 0, 6, 3, 0, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 0, ?d = 6, ?start = 0, ?end = 2

- busy(1, 0, 6, mill, 0, 3)
- busy(3, 0, 6, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 3

### clash(1, 0, 6, 3, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 3, ?start = 1, ?end = 3

- busy(1, 0, 6, mill, 0, 3)
- busy(3, 1, 3, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### clash(1, 0, 6, 3, 1, 4)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 4, ?start = 1, ?end = 3

- busy(1, 0, 6, mill, 0, 3)
- busy(3, 1, 4, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### clash(1, 0, 6, 3, 1, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 5, ?start = 1, ?end = 3

- busy(1, 0, 6, mill, 0, 3)
- busy(3, 1, 5, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### clash(1, 0, 6, 3, 1, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 1, ?d = 6, ?start = 1, ?end = 3

- busy(1, 0, 6, mill, 0, 3)
- busy(3, 1, 6, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 3

### clash(1, 0, 6, 3, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(1, 0, 6, mill, 0, 3)
- busy(3, 2, 4, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### clash(1, 0, 6, 3, 2, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(1, 0, 6, mill, 0, 3)
- busy(3, 2, 5, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### clash(1, 0, 6, 3, 2, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = mill, ?from = 0, ?until = 3, ?k = 3, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(1, 0, 6, mill, 0, 3)
- busy(3, 2, 6, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### clash(1, 0, 6, 2, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = mill, ?from = 0, ?until = 3, ?k = 2, ?c = 0, ?d = 2, ?start = 2, ?end = 6

- busy(1, 0, 6, mill, 0, 3)
- busy(2, 0, 2, mill, 2, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 0 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### clash(1, 1, 4, 3, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 2, ?start = 0, ?end = 2

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 0, 2, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### busy(1, 1, 4, mill, 1, 4)

Clause 12, line 40:

?job = 1, ?first = 1, ?second = 4, ?ready = 6, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?end = 4

- plan(1, 1, 4, 6)
- job(1, mill, 3, lathe, 2)
- ?first must be a number
- ?hoursA must be a number
- 4 = 1 + 3

### clash(1, 1, 4, 3, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 3, ?start = 0, ?end = 2

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 0, 3, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### clash(1, 1, 4, 3, 0, 4)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 4, ?start = 0, ?end = 2

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 0, 4, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### clash(1, 1, 4, 3, 0, 5)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 5, ?start = 0, ?end = 2

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 0, 5, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### clash(1, 1, 4, 3, 0, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 6, ?start = 0, ?end = 2

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 0, 6, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### clash(1, 1, 4, 3, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 1, ?d = 3, ?start = 1, ?end = 3

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 1, 3, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 4

### clash(1, 1, 4, 3, 1, 4)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 1, ?d = 4, ?start = 1, ?end = 3

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 1, 4, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 4

### clash(1, 1, 4, 3, 1, 5)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 1, ?d = 5, ?start = 1, ?end = 3

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 1, 5, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 4

### clash(1, 1, 4, 3, 1, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 1, ?d = 6, ?start = 1, ?end = 3

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 1, 6, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 4

### clash(1, 1, 4, 3, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 2, 4, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### clash(1, 1, 4, 3, 2, 5)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 2, 5, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### clash(1, 1, 4, 3, 2, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 2, 6, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### clash(1, 1, 4, 3, 3, 5)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 3, 5, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### busy(3, 3, 5, mill, 3, 5)

Clause 12, line 40:

?job = 3, ?first = 3, ?second = 5, ?ready = 8, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 5

- plan(3, 3, 5, 8)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 5 = 3 + 2

### clash(1, 1, 4, 3, 3, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(1, 1, 4, mill, 1, 4)
- busy(3, 3, 6, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### busy(3, 3, 6, mill, 3, 5)

Clause 12, line 40:

?job = 3, ?first = 3, ?second = 6, ?ready = 9, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 5

- plan(3, 3, 6, 9)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 5 = 3 + 2

### clash(1, 1, 4, 2, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 2, ?c = 0, ?d = 2, ?start = 2, ?end = 6

- busy(1, 1, 4, mill, 1, 4)
- busy(2, 0, 2, mill, 2, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### clash(1, 1, 4, 2, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 2, ?c = 0, ?d = 3, ?start = 3, ?end = 7

- busy(1, 1, 4, mill, 1, 4)
- busy(2, 0, 3, mill, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### busy(2, 0, 3, mill, 3, 7)

Clause 13, line 46:

?job = 2, ?first = 0, ?second = 3, ?ready = 7, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 0, 3, 7)
- job(2, lathe, 2, mill, 4)

### clash(1, 1, 4, 2, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = mill, ?from = 1, ?until = 4, ?k = 2, ?c = 1, ?d = 3, ?start = 3, ?end = 7

- busy(1, 1, 4, mill, 1, 4)
- busy(2, 1, 3, mill, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### busy(2, 1, 3, mill, 3, 7)

Clause 13, line 46:

?job = 2, ?first = 1, ?second = 3, ?ready = 7, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 1, 3, 7)
- job(2, lathe, 2, mill, 4)

### clash(1, 1, 5, 3, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 2, ?start = 0, ?end = 2

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 0, 2, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### busy(1, 1, 5, mill, 1, 4)

Clause 12, line 40:

?job = 1, ?first = 1, ?second = 5, ?ready = 7, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?end = 4

- plan(1, 1, 5, 7)
- job(1, mill, 3, lathe, 2)
- ?first must be a number
- ?hoursA must be a number
- 4 = 1 + 3

### clash(1, 1, 5, 3, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 3, ?start = 0, ?end = 2

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 0, 3, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### clash(1, 1, 5, 3, 0, 4)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 4, ?start = 0, ?end = 2

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 0, 4, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### clash(1, 1, 5, 3, 0, 5)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 5, ?start = 0, ?end = 2

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 0, 5, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### clash(1, 1, 5, 3, 0, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 6, ?start = 0, ?end = 2

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 0, 6, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### clash(1, 1, 5, 3, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 1, ?d = 3, ?start = 1, ?end = 3

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 1, 3, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 4

### clash(1, 1, 5, 3, 1, 4)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 1, ?d = 4, ?start = 1, ?end = 3

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 1, 4, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 4

### clash(1, 1, 5, 3, 1, 5)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 1, ?d = 5, ?start = 1, ?end = 3

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 1, 5, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 4

### clash(1, 1, 5, 3, 1, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 1, ?d = 6, ?start = 1, ?end = 3

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 1, 6, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 4

### clash(1, 1, 5, 3, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 2, 4, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### clash(1, 1, 5, 3, 2, 5)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 2, 5, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### clash(1, 1, 5, 3, 2, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 2, 6, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### clash(1, 1, 5, 3, 3, 5)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 3, 5, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### clash(1, 1, 5, 3, 3, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(1, 1, 5, mill, 1, 4)
- busy(3, 3, 6, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### clash(1, 1, 5, 2, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 2, ?c = 0, ?d = 2, ?start = 2, ?end = 6

- busy(1, 1, 5, mill, 1, 4)
- busy(2, 0, 2, mill, 2, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### clash(1, 1, 5, 2, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 2, ?c = 0, ?d = 3, ?start = 3, ?end = 7

- busy(1, 1, 5, mill, 1, 4)
- busy(2, 0, 3, mill, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### clash(1, 1, 5, 2, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = mill, ?from = 1, ?until = 4, ?k = 2, ?c = 1, ?d = 3, ?start = 3, ?end = 7

- busy(1, 1, 5, mill, 1, 4)
- busy(2, 1, 3, mill, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### clash(1, 1, 6, 3, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 2, ?start = 0, ?end = 2

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 0, 2, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### busy(1, 1, 6, mill, 1, 4)

Clause 12, line 40:

?job = 1, ?first = 1, ?second = 6, ?ready = 8, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?end = 4

- plan(1, 1, 6, 8)
- job(1, mill, 3, lathe, 2)
- ?first must be a number
- ?hoursA must be a number
- 4 = 1 + 3

### clash(1, 1, 6, 3, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 3, ?start = 0, ?end = 2

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 0, 3, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### clash(1, 1, 6, 3, 0, 4)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 4, ?start = 0, ?end = 2

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 0, 4, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### clash(1, 1, 6, 3, 0, 5)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 5, ?start = 0, ?end = 2

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 0, 5, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### clash(1, 1, 6, 3, 0, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 0, ?d = 6, ?start = 0, ?end = 2

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 0, 6, mill, 0, 2)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 2
- ?start must be a number or a date
- ?until must be a number or a date
- 0 \< 4

### clash(1, 1, 6, 3, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 1, ?d = 3, ?start = 1, ?end = 3

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 1, 3, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 4

### clash(1, 1, 6, 3, 1, 4)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 1, ?d = 4, ?start = 1, ?end = 3

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 1, 4, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 4

### clash(1, 1, 6, 3, 1, 5)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 1, ?d = 5, ?start = 1, ?end = 3

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 1, 5, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 4

### clash(1, 1, 6, 3, 1, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 1, ?d = 6, ?start = 1, ?end = 3

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 1, 6, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 4

### clash(1, 1, 6, 3, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 2, 4, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### clash(1, 1, 6, 3, 2, 5)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 2, 5, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### clash(1, 1, 6, 3, 2, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 2, 6, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### clash(1, 1, 6, 3, 3, 5)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 3, 5, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### clash(1, 1, 6, 3, 3, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 3, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(1, 1, 6, mill, 1, 4)
- busy(3, 3, 6, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### clash(1, 1, 6, 2, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 2, ?c = 0, ?d = 2, ?start = 2, ?end = 6

- busy(1, 1, 6, mill, 1, 4)
- busy(2, 0, 2, mill, 2, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### clash(1, 1, 6, 2, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 2, ?c = 0, ?d = 3, ?start = 3, ?end = 7

- busy(1, 1, 6, mill, 1, 4)
- busy(2, 0, 3, mill, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### clash(1, 1, 6, 2, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = mill, ?from = 1, ?until = 4, ?k = 2, ?c = 1, ?d = 3, ?start = 3, ?end = 7

- busy(1, 1, 6, mill, 1, 4)
- busy(2, 1, 3, mill, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### clash(1, 2, 5, 3, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 1, ?d = 3, ?start = 1, ?end = 3

- busy(1, 2, 5, mill, 2, 5)
- busy(3, 1, 3, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 5

### busy(1, 2, 5, mill, 2, 5)

Clause 12, line 40:

?job = 1, ?first = 2, ?second = 5, ?ready = 7, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?end = 5

- plan(1, 2, 5, 7)
- job(1, mill, 3, lathe, 2)
- ?first must be a number
- ?hoursA must be a number
- 5 = 2 + 3

### clash(1, 2, 5, 3, 1, 4)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 1, ?d = 4, ?start = 1, ?end = 3

- busy(1, 2, 5, mill, 2, 5)
- busy(3, 1, 4, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 5

### clash(1, 2, 5, 3, 1, 5)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 1, ?d = 5, ?start = 1, ?end = 3

- busy(1, 2, 5, mill, 2, 5)
- busy(3, 1, 5, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 5

### clash(1, 2, 5, 3, 1, 6)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 1, ?d = 6, ?start = 1, ?end = 3

- busy(1, 2, 5, mill, 2, 5)
- busy(3, 1, 6, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 5

### clash(1, 2, 5, 3, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(1, 2, 5, mill, 2, 5)
- busy(3, 2, 4, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 5

### clash(1, 2, 5, 3, 2, 5)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(1, 2, 5, mill, 2, 5)
- busy(3, 2, 5, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 5

### clash(1, 2, 5, 3, 2, 6)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(1, 2, 5, mill, 2, 5)
- busy(3, 2, 6, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 5

### clash(1, 2, 5, 3, 3, 5)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(1, 2, 5, mill, 2, 5)
- busy(3, 3, 5, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(1, 2, 5, 3, 3, 6)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(1, 2, 5, mill, 2, 5)
- busy(3, 3, 6, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(1, 2, 5, 3, 4, 6)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(1, 2, 5, mill, 2, 5)
- busy(3, 4, 6, mill, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### busy(3, 4, 6, mill, 4, 6)

Clause 12, line 40:

?job = 3, ?first = 4, ?second = 6, ?ready = 9, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3, ?end = 6

- plan(3, 4, 6, 9)
- job(3, mill, 2, lathe, 3)
- ?first must be a number
- ?hoursA must be a number
- 6 = 4 + 2

### clash(1, 2, 5, 2, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 2, ?c = 0, ?d = 2, ?start = 2, ?end = 6

- busy(1, 2, 5, mill, 2, 5)
- busy(2, 0, 2, mill, 2, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 5

### clash(1, 2, 5, 2, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 2, ?c = 0, ?d = 3, ?start = 3, ?end = 7

- busy(1, 2, 5, mill, 2, 5)
- busy(2, 0, 3, mill, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(1, 2, 5, 2, 0, 4)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 2, ?c = 0, ?d = 4, ?start = 4, ?end = 8

- busy(1, 2, 5, mill, 2, 5)
- busy(2, 0, 4, mill, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### busy(2, 0, 4, mill, 4, 8)

Clause 13, line 46:

?job = 2, ?first = 0, ?second = 4, ?ready = 8, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 0, 4, 8)
- job(2, lathe, 2, mill, 4)

### clash(1, 2, 5, 2, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 2, ?c = 1, ?d = 3, ?start = 3, ?end = 7

- busy(1, 2, 5, mill, 2, 5)
- busy(2, 1, 3, mill, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(1, 2, 5, 2, 1, 4)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 2, ?c = 1, ?d = 4, ?start = 4, ?end = 8

- busy(1, 2, 5, mill, 2, 5)
- busy(2, 1, 4, mill, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### busy(2, 1, 4, mill, 4, 8)

Clause 13, line 46:

?job = 2, ?first = 1, ?second = 4, ?ready = 8, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 1, 4, 8)
- job(2, lathe, 2, mill, 4)

### clash(1, 2, 5, 2, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = mill, ?from = 2, ?until = 5, ?k = 2, ?c = 2, ?d = 4, ?start = 4, ?end = 8

- busy(1, 2, 5, mill, 2, 5)
- busy(2, 2, 4, mill, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### busy(2, 2, 4, mill, 4, 8)

Clause 13, line 46:

?job = 2, ?first = 2, ?second = 4, ?ready = 8, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 2, 4, 8)
- job(2, lathe, 2, mill, 4)

### clash(1, 2, 6, 3, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 1, ?d = 3, ?start = 1, ?end = 3

- busy(1, 2, 6, mill, 2, 5)
- busy(3, 1, 3, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 5

### busy(1, 2, 6, mill, 2, 5)

Clause 12, line 40:

?job = 1, ?first = 2, ?second = 6, ?ready = 8, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?end = 5

- plan(1, 2, 6, 8)
- job(1, mill, 3, lathe, 2)
- ?first must be a number
- ?hoursA must be a number
- 5 = 2 + 3

### clash(1, 2, 6, 3, 1, 4)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 1, ?d = 4, ?start = 1, ?end = 3

- busy(1, 2, 6, mill, 2, 5)
- busy(3, 1, 4, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 5

### clash(1, 2, 6, 3, 1, 5)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 1, ?d = 5, ?start = 1, ?end = 3

- busy(1, 2, 6, mill, 2, 5)
- busy(3, 1, 5, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 5

### clash(1, 2, 6, 3, 1, 6)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 1, ?d = 6, ?start = 1, ?end = 3

- busy(1, 2, 6, mill, 2, 5)
- busy(3, 1, 6, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 5

### clash(1, 2, 6, 3, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(1, 2, 6, mill, 2, 5)
- busy(3, 2, 4, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 5

### clash(1, 2, 6, 3, 2, 5)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(1, 2, 6, mill, 2, 5)
- busy(3, 2, 5, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 5

### clash(1, 2, 6, 3, 2, 6)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(1, 2, 6, mill, 2, 5)
- busy(3, 2, 6, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 5

### clash(1, 2, 6, 3, 3, 5)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(1, 2, 6, mill, 2, 5)
- busy(3, 3, 5, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(1, 2, 6, 3, 3, 6)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(1, 2, 6, mill, 2, 5)
- busy(3, 3, 6, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(1, 2, 6, 3, 4, 6)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 3, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(1, 2, 6, mill, 2, 5)
- busy(3, 4, 6, mill, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### clash(1, 2, 6, 2, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 2, ?c = 0, ?d = 2, ?start = 2, ?end = 6

- busy(1, 2, 6, mill, 2, 5)
- busy(2, 0, 2, mill, 2, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 5

### clash(1, 2, 6, 2, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 2, ?c = 0, ?d = 3, ?start = 3, ?end = 7

- busy(1, 2, 6, mill, 2, 5)
- busy(2, 0, 3, mill, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(1, 2, 6, 2, 0, 4)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 2, ?c = 0, ?d = 4, ?start = 4, ?end = 8

- busy(1, 2, 6, mill, 2, 5)
- busy(2, 0, 4, mill, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### clash(1, 2, 6, 2, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 2, ?c = 1, ?d = 3, ?start = 3, ?end = 7

- busy(1, 2, 6, mill, 2, 5)
- busy(2, 1, 3, mill, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(1, 2, 6, 2, 1, 4)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 2, ?c = 1, ?d = 4, ?start = 4, ?end = 8

- busy(1, 2, 6, mill, 2, 5)
- busy(2, 1, 4, mill, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### clash(1, 2, 6, 2, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = mill, ?from = 2, ?until = 5, ?k = 2, ?c = 2, ?d = 4, ?start = 4, ?end = 8

- busy(1, 2, 6, mill, 2, 5)
- busy(2, 2, 4, mill, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### clash(1, 3, 6, 3, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 3, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(1, 3, 6, mill, 3, 6)
- busy(3, 2, 4, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 6

### busy(1, 3, 6, mill, 3, 6)

Clause 12, line 40:

?job = 1, ?first = 3, ?second = 6, ?ready = 8, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2, ?end = 6

- plan(1, 3, 6, 8)
- job(1, mill, 3, lathe, 2)
- ?first must be a number
- ?hoursA must be a number
- 6 = 3 + 3

### clash(1, 3, 6, 3, 2, 5)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 3, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(1, 3, 6, mill, 3, 6)
- busy(3, 2, 5, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 6

### clash(1, 3, 6, 3, 2, 6)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 3, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(1, 3, 6, mill, 3, 6)
- busy(3, 2, 6, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 6

### clash(1, 3, 6, 3, 3, 5)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 3, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(1, 3, 6, mill, 3, 6)
- busy(3, 3, 5, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 6

### clash(1, 3, 6, 3, 3, 6)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 3, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(1, 3, 6, mill, 3, 6)
- busy(3, 3, 6, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 6

### clash(1, 3, 6, 3, 4, 6)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 3, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(1, 3, 6, mill, 3, 6)
- busy(3, 4, 6, mill, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 6

### clash(1, 3, 6, 2, 0, 2)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 2, ?c = 0, ?d = 2, ?start = 2, ?end = 6

- busy(1, 3, 6, mill, 3, 6)
- busy(2, 0, 2, mill, 2, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 6

### clash(1, 3, 6, 2, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 2, ?c = 0, ?d = 3, ?start = 3, ?end = 7

- busy(1, 3, 6, mill, 3, 6)
- busy(2, 0, 3, mill, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 6

### clash(1, 3, 6, 2, 0, 4)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 2, ?c = 0, ?d = 4, ?start = 4, ?end = 8

- busy(1, 3, 6, mill, 3, 6)
- busy(2, 0, 4, mill, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 6

### clash(1, 3, 6, 2, 0, 5)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 2, ?c = 0, ?d = 5, ?start = 5, ?end = 9

- busy(1, 3, 6, mill, 3, 6)
- busy(2, 0, 5, mill, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 6

### busy(2, 0, 5, mill, 5, 9)

Clause 13, line 46:

?job = 2, ?first = 0, ?second = 5, ?ready = 9, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 0, 5, 9)
- job(2, lathe, 2, mill, 4)

### clash(1, 3, 6, 2, 1, 3)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 2, ?c = 1, ?d = 3, ?start = 3, ?end = 7

- busy(1, 3, 6, mill, 3, 6)
- busy(2, 1, 3, mill, 3, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 6

### clash(1, 3, 6, 2, 1, 4)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 2, ?c = 1, ?d = 4, ?start = 4, ?end = 8

- busy(1, 3, 6, mill, 3, 6)
- busy(2, 1, 4, mill, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 6

### clash(1, 3, 6, 2, 1, 5)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 2, ?c = 1, ?d = 5, ?start = 5, ?end = 9

- busy(1, 3, 6, mill, 3, 6)
- busy(2, 1, 5, mill, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 6

### busy(2, 1, 5, mill, 5, 9)

Clause 13, line 46:

?job = 2, ?first = 1, ?second = 5, ?ready = 9, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 1, 5, 9)
- job(2, lathe, 2, mill, 4)

### clash(1, 3, 6, 2, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 2, ?c = 2, ?d = 4, ?start = 4, ?end = 8

- busy(1, 3, 6, mill, 3, 6)
- busy(2, 2, 4, mill, 4, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 6

### clash(1, 3, 6, 2, 2, 5)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 2, ?c = 2, ?d = 5, ?start = 5, ?end = 9

- busy(1, 3, 6, mill, 3, 6)
- busy(2, 2, 5, mill, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 6

### busy(2, 2, 5, mill, 5, 9)

Clause 13, line 46:

?job = 2, ?first = 2, ?second = 5, ?ready = 9, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 2, 5, 9)
- job(2, lathe, 2, mill, 4)

### clash(1, 3, 6, 2, 3, 5)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = mill, ?from = 3, ?until = 6, ?k = 2, ?c = 3, ?d = 5, ?start = 5, ?end = 9

- busy(1, 3, 6, mill, 3, 6)
- busy(2, 3, 5, mill, 5, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 6

### busy(2, 3, 5, mill, 5, 9)

Clause 13, line 46:

?job = 2, ?first = 3, ?second = 5, ?ready = 9, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 3, 5, 9)
- job(2, lathe, 2, mill, 4)

### clash(2, 1, 3, 3, 0, 2)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 3, ?machine = lathe, ?from = 1, ?until = 3, ?k = 3, ?c = 0, ?d = 2, ?start = 2, ?end = 5

- busy(2, 1, 3, lathe, 1, 3)
- busy(3, 0, 2, lathe, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### busy(2, 1, 3, lathe, 1, 3)

Clause 12, line 40:

?job = 2, ?first = 1, ?second = 3, ?ready = 7, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 3

- plan(2, 1, 3, 7)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 3 = 1 + 2

### busy(3, 0, 2, lathe, 2, 5)

Clause 13, line 46:

?job = 3, ?first = 0, ?second = 2, ?ready = 5, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 0, 2, 5)
- job(3, mill, 2, lathe, 3)

### clash(2, 1, 4, 3, 0, 2)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 4, ?machine = lathe, ?from = 1, ?until = 3, ?k = 3, ?c = 0, ?d = 2, ?start = 2, ?end = 5

- busy(2, 1, 4, lathe, 1, 3)
- busy(3, 0, 2, lathe, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### busy(2, 1, 4, lathe, 1, 3)

Clause 12, line 40:

?job = 2, ?first = 1, ?second = 4, ?ready = 8, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 3

- plan(2, 1, 4, 8)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 3 = 1 + 2

### clash(2, 1, 5, 3, 0, 2)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 5, ?machine = lathe, ?from = 1, ?until = 3, ?k = 3, ?c = 0, ?d = 2, ?start = 2, ?end = 5

- busy(2, 1, 5, lathe, 1, 3)
- busy(3, 0, 2, lathe, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### busy(2, 1, 5, lathe, 1, 3)

Clause 12, line 40:

?job = 2, ?first = 1, ?second = 5, ?ready = 9, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 3

- plan(2, 1, 5, 9)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 3 = 1 + 2

### clash(2, 1, 6, 3, 0, 2)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 6, ?machine = lathe, ?from = 1, ?until = 3, ?k = 3, ?c = 0, ?d = 2, ?start = 2, ?end = 5

- busy(2, 1, 6, lathe, 1, 3)
- busy(3, 0, 2, lathe, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 1 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 3

### busy(2, 1, 6, lathe, 1, 3)

Clause 12, line 40:

?job = 2, ?first = 1, ?second = 6, ?ready = 10, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 3

- plan(2, 1, 6, 10)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 3 = 1 + 2

### clash(2, 2, 4, 3, 0, 2)

Clause 14, line 51:

?j = 2, ?a = 2, ?b = 4, ?machine = lathe, ?from = 2, ?until = 4, ?k = 3, ?c = 0, ?d = 2, ?start = 2, ?end = 5

- busy(2, 2, 4, lathe, 2, 4)
- busy(3, 0, 2, lathe, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### busy(2, 2, 4, lathe, 2, 4)

Clause 12, line 40:

?job = 2, ?first = 2, ?second = 4, ?ready = 8, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 4

- plan(2, 2, 4, 8)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 4 = 2 + 2

### clash(2, 2, 4, 3, 0, 3)

Clause 14, line 51:

?j = 2, ?a = 2, ?b = 4, ?machine = lathe, ?from = 2, ?until = 4, ?k = 3, ?c = 0, ?d = 3, ?start = 3, ?end = 6

- busy(2, 2, 4, lathe, 2, 4)
- busy(3, 0, 3, lathe, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### busy(3, 0, 3, lathe, 3, 6)

Clause 13, line 46:

?job = 3, ?first = 0, ?second = 3, ?ready = 6, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 0, 3, 6)
- job(3, mill, 2, lathe, 3)

### clash(2, 2, 4, 3, 1, 3)

Clause 14, line 51:

?j = 2, ?a = 2, ?b = 4, ?machine = lathe, ?from = 2, ?until = 4, ?k = 3, ?c = 1, ?d = 3, ?start = 3, ?end = 6

- busy(2, 2, 4, lathe, 2, 4)
- busy(3, 1, 3, lathe, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### busy(3, 1, 3, lathe, 3, 6)

Clause 13, line 46:

?job = 3, ?first = 1, ?second = 3, ?ready = 6, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 1, 3, 6)
- job(3, mill, 2, lathe, 3)

### clash(2, 2, 5, 3, 0, 2)

Clause 14, line 51:

?j = 2, ?a = 2, ?b = 5, ?machine = lathe, ?from = 2, ?until = 4, ?k = 3, ?c = 0, ?d = 2, ?start = 2, ?end = 5

- busy(2, 2, 5, lathe, 2, 4)
- busy(3, 0, 2, lathe, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### busy(2, 2, 5, lathe, 2, 4)

Clause 12, line 40:

?job = 2, ?first = 2, ?second = 5, ?ready = 9, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 4

- plan(2, 2, 5, 9)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 4 = 2 + 2

### clash(2, 2, 5, 3, 0, 3)

Clause 14, line 51:

?j = 2, ?a = 2, ?b = 5, ?machine = lathe, ?from = 2, ?until = 4, ?k = 3, ?c = 0, ?d = 3, ?start = 3, ?end = 6

- busy(2, 2, 5, lathe, 2, 4)
- busy(3, 0, 3, lathe, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### clash(2, 2, 5, 3, 1, 3)

Clause 14, line 51:

?j = 2, ?a = 2, ?b = 5, ?machine = lathe, ?from = 2, ?until = 4, ?k = 3, ?c = 1, ?d = 3, ?start = 3, ?end = 6

- busy(2, 2, 5, lathe, 2, 4)
- busy(3, 1, 3, lathe, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### clash(2, 2, 6, 3, 0, 2)

Clause 14, line 51:

?j = 2, ?a = 2, ?b = 6, ?machine = lathe, ?from = 2, ?until = 4, ?k = 3, ?c = 0, ?d = 2, ?start = 2, ?end = 5

- busy(2, 2, 6, lathe, 2, 4)
- busy(3, 0, 2, lathe, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 4

### busy(2, 2, 6, lathe, 2, 4)

Clause 12, line 40:

?job = 2, ?first = 2, ?second = 6, ?ready = 10, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 4

- plan(2, 2, 6, 10)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 4 = 2 + 2

### clash(2, 2, 6, 3, 0, 3)

Clause 14, line 51:

?j = 2, ?a = 2, ?b = 6, ?machine = lathe, ?from = 2, ?until = 4, ?k = 3, ?c = 0, ?d = 3, ?start = 3, ?end = 6

- busy(2, 2, 6, lathe, 2, 4)
- busy(3, 0, 3, lathe, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### clash(2, 2, 6, 3, 1, 3)

Clause 14, line 51:

?j = 2, ?a = 2, ?b = 6, ?machine = lathe, ?from = 2, ?until = 4, ?k = 3, ?c = 1, ?d = 3, ?start = 3, ?end = 6

- busy(2, 2, 6, lathe, 2, 4)
- busy(3, 1, 3, lathe, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 4

### clash(2, 3, 5, 3, 0, 2)

Clause 14, line 51:

?j = 2, ?a = 3, ?b = 5, ?machine = lathe, ?from = 3, ?until = 5, ?k = 3, ?c = 0, ?d = 2, ?start = 2, ?end = 5

- busy(2, 3, 5, lathe, 3, 5)
- busy(3, 0, 2, lathe, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 5

### busy(2, 3, 5, lathe, 3, 5)

Clause 12, line 40:

?job = 2, ?first = 3, ?second = 5, ?ready = 9, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 5

- plan(2, 3, 5, 9)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 5 = 3 + 2

### clash(2, 3, 5, 3, 0, 3)

Clause 14, line 51:

?j = 2, ?a = 3, ?b = 5, ?machine = lathe, ?from = 3, ?until = 5, ?k = 3, ?c = 0, ?d = 3, ?start = 3, ?end = 6

- busy(2, 3, 5, lathe, 3, 5)
- busy(3, 0, 3, lathe, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(2, 3, 5, 3, 0, 4)

Clause 14, line 51:

?j = 2, ?a = 3, ?b = 5, ?machine = lathe, ?from = 3, ?until = 5, ?k = 3, ?c = 0, ?d = 4, ?start = 4, ?end = 7

- busy(2, 3, 5, lathe, 3, 5)
- busy(3, 0, 4, lathe, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### busy(3, 0, 4, lathe, 4, 7)

Clause 13, line 46:

?job = 3, ?first = 0, ?second = 4, ?ready = 7, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 0, 4, 7)
- job(3, mill, 2, lathe, 3)

### clash(2, 3, 5, 3, 1, 3)

Clause 14, line 51:

?j = 2, ?a = 3, ?b = 5, ?machine = lathe, ?from = 3, ?until = 5, ?k = 3, ?c = 1, ?d = 3, ?start = 3, ?end = 6

- busy(2, 3, 5, lathe, 3, 5)
- busy(3, 1, 3, lathe, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(2, 3, 5, 3, 1, 4)

Clause 14, line 51:

?j = 2, ?a = 3, ?b = 5, ?machine = lathe, ?from = 3, ?until = 5, ?k = 3, ?c = 1, ?d = 4, ?start = 4, ?end = 7

- busy(2, 3, 5, lathe, 3, 5)
- busy(3, 1, 4, lathe, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### busy(3, 1, 4, lathe, 4, 7)

Clause 13, line 46:

?job = 3, ?first = 1, ?second = 4, ?ready = 7, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 1, 4, 7)
- job(3, mill, 2, lathe, 3)

### clash(2, 3, 5, 3, 2, 4)

Clause 14, line 51:

?j = 2, ?a = 3, ?b = 5, ?machine = lathe, ?from = 3, ?until = 5, ?k = 3, ?c = 2, ?d = 4, ?start = 4, ?end = 7

- busy(2, 3, 5, lathe, 3, 5)
- busy(3, 2, 4, lathe, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### busy(3, 2, 4, lathe, 4, 7)

Clause 13, line 46:

?job = 3, ?first = 2, ?second = 4, ?ready = 7, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 2, 4, 7)
- job(3, mill, 2, lathe, 3)

### clash(2, 3, 6, 3, 0, 2)

Clause 14, line 51:

?j = 2, ?a = 3, ?b = 6, ?machine = lathe, ?from = 3, ?until = 5, ?k = 3, ?c = 0, ?d = 2, ?start = 2, ?end = 5

- busy(2, 3, 6, lathe, 3, 5)
- busy(3, 0, 2, lathe, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 5

### busy(2, 3, 6, lathe, 3, 5)

Clause 12, line 40:

?job = 2, ?first = 3, ?second = 6, ?ready = 10, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 5

- plan(2, 3, 6, 10)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 5 = 3 + 2

### clash(2, 3, 6, 3, 0, 3)

Clause 14, line 51:

?j = 2, ?a = 3, ?b = 6, ?machine = lathe, ?from = 3, ?until = 5, ?k = 3, ?c = 0, ?d = 3, ?start = 3, ?end = 6

- busy(2, 3, 6, lathe, 3, 5)
- busy(3, 0, 3, lathe, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(2, 3, 6, 3, 0, 4)

Clause 14, line 51:

?j = 2, ?a = 3, ?b = 6, ?machine = lathe, ?from = 3, ?until = 5, ?k = 3, ?c = 0, ?d = 4, ?start = 4, ?end = 7

- busy(2, 3, 6, lathe, 3, 5)
- busy(3, 0, 4, lathe, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### clash(2, 3, 6, 3, 1, 3)

Clause 14, line 51:

?j = 2, ?a = 3, ?b = 6, ?machine = lathe, ?from = 3, ?until = 5, ?k = 3, ?c = 1, ?d = 3, ?start = 3, ?end = 6

- busy(2, 3, 6, lathe, 3, 5)
- busy(3, 1, 3, lathe, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(2, 3, 6, 3, 1, 4)

Clause 14, line 51:

?j = 2, ?a = 3, ?b = 6, ?machine = lathe, ?from = 3, ?until = 5, ?k = 3, ?c = 1, ?d = 4, ?start = 4, ?end = 7

- busy(2, 3, 6, lathe, 3, 5)
- busy(3, 1, 4, lathe, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### clash(2, 3, 6, 3, 2, 4)

Clause 14, line 51:

?j = 2, ?a = 3, ?b = 6, ?machine = lathe, ?from = 3, ?until = 5, ?k = 3, ?c = 2, ?d = 4, ?start = 4, ?end = 7

- busy(2, 3, 6, lathe, 3, 5)
- busy(3, 2, 4, lathe, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### clash(2, 4, 6, 3, 0, 2)

Clause 14, line 51:

?j = 2, ?a = 4, ?b = 6, ?machine = lathe, ?from = 4, ?until = 6, ?k = 3, ?c = 0, ?d = 2, ?start = 2, ?end = 5

- busy(2, 4, 6, lathe, 4, 6)
- busy(3, 0, 2, lathe, 2, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 6

### busy(2, 4, 6, lathe, 4, 6)

Clause 12, line 40:

?job = 2, ?first = 4, ?second = 6, ?ready = 10, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 6

- plan(2, 4, 6, 10)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 6 = 4 + 2

### clash(2, 4, 6, 3, 0, 3)

Clause 14, line 51:

?j = 2, ?a = 4, ?b = 6, ?machine = lathe, ?from = 4, ?until = 6, ?k = 3, ?c = 0, ?d = 3, ?start = 3, ?end = 6

- busy(2, 4, 6, lathe, 4, 6)
- busy(3, 0, 3, lathe, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 6

### clash(2, 4, 6, 3, 0, 4)

Clause 14, line 51:

?j = 2, ?a = 4, ?b = 6, ?machine = lathe, ?from = 4, ?until = 6, ?k = 3, ?c = 0, ?d = 4, ?start = 4, ?end = 7

- busy(2, 4, 6, lathe, 4, 6)
- busy(3, 0, 4, lathe, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 6

### clash(2, 4, 6, 3, 0, 5)

Clause 14, line 51:

?j = 2, ?a = 4, ?b = 6, ?machine = lathe, ?from = 4, ?until = 6, ?k = 3, ?c = 0, ?d = 5, ?start = 5, ?end = 8

- busy(2, 4, 6, lathe, 4, 6)
- busy(3, 0, 5, lathe, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 6

### busy(3, 0, 5, lathe, 5, 8)

Clause 13, line 46:

?job = 3, ?first = 0, ?second = 5, ?ready = 8, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 0, 5, 8)
- job(3, mill, 2, lathe, 3)

### clash(2, 4, 6, 3, 1, 3)

Clause 14, line 51:

?j = 2, ?a = 4, ?b = 6, ?machine = lathe, ?from = 4, ?until = 6, ?k = 3, ?c = 1, ?d = 3, ?start = 3, ?end = 6

- busy(2, 4, 6, lathe, 4, 6)
- busy(3, 1, 3, lathe, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 6

### clash(2, 4, 6, 3, 1, 4)

Clause 14, line 51:

?j = 2, ?a = 4, ?b = 6, ?machine = lathe, ?from = 4, ?until = 6, ?k = 3, ?c = 1, ?d = 4, ?start = 4, ?end = 7

- busy(2, 4, 6, lathe, 4, 6)
- busy(3, 1, 4, lathe, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 6

### clash(2, 4, 6, 3, 1, 5)

Clause 14, line 51:

?j = 2, ?a = 4, ?b = 6, ?machine = lathe, ?from = 4, ?until = 6, ?k = 3, ?c = 1, ?d = 5, ?start = 5, ?end = 8

- busy(2, 4, 6, lathe, 4, 6)
- busy(3, 1, 5, lathe, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 6

### busy(3, 1, 5, lathe, 5, 8)

Clause 13, line 46:

?job = 3, ?first = 1, ?second = 5, ?ready = 8, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 1, 5, 8)
- job(3, mill, 2, lathe, 3)

### clash(2, 4, 6, 3, 2, 4)

Clause 14, line 51:

?j = 2, ?a = 4, ?b = 6, ?machine = lathe, ?from = 4, ?until = 6, ?k = 3, ?c = 2, ?d = 4, ?start = 4, ?end = 7

- busy(2, 4, 6, lathe, 4, 6)
- busy(3, 2, 4, lathe, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 6

### clash(2, 4, 6, 3, 2, 5)

Clause 14, line 51:

?j = 2, ?a = 4, ?b = 6, ?machine = lathe, ?from = 4, ?until = 6, ?k = 3, ?c = 2, ?d = 5, ?start = 5, ?end = 8

- busy(2, 4, 6, lathe, 4, 6)
- busy(3, 2, 5, lathe, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 6

### busy(3, 2, 5, lathe, 5, 8)

Clause 13, line 46:

?job = 3, ?first = 2, ?second = 5, ?ready = 8, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 2, 5, 8)
- job(3, mill, 2, lathe, 3)

### clash(2, 4, 6, 3, 3, 5)

Clause 14, line 51:

?j = 2, ?a = 4, ?b = 6, ?machine = lathe, ?from = 4, ?until = 6, ?k = 3, ?c = 3, ?d = 5, ?start = 5, ?end = 8

- busy(2, 4, 6, lathe, 4, 6)
- busy(3, 3, 5, lathe, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 6

### busy(3, 3, 5, lathe, 5, 8)

Clause 13, line 46:

?job = 3, ?first = 3, ?second = 5, ?ready = 8, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 3, 5, 8)
- job(3, mill, 2, lathe, 3)

### clash(1, 0, 3, 2, 2, 4)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = lathe, ?from = 3, ?until = 5, ?k = 2, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(1, 0, 3, lathe, 3, 5)
- busy(2, 2, 4, lathe, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 5

### busy(1, 0, 3, lathe, 3, 5)

Clause 13, line 46:

?job = 1, ?first = 0, ?second = 3, ?ready = 5, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2

- plan(1, 0, 3, 5)
- job(1, mill, 3, lathe, 2)

### clash(1, 0, 3, 2, 2, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = lathe, ?from = 3, ?until = 5, ?k = 2, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(1, 0, 3, lathe, 3, 5)
- busy(2, 2, 5, lathe, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 5

### clash(1, 0, 3, 2, 2, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = lathe, ?from = 3, ?until = 5, ?k = 2, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(1, 0, 3, lathe, 3, 5)
- busy(2, 2, 6, lathe, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 5

### clash(1, 0, 3, 2, 3, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = lathe, ?from = 3, ?until = 5, ?k = 2, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(1, 0, 3, lathe, 3, 5)
- busy(2, 3, 5, lathe, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(1, 0, 3, 2, 3, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = lathe, ?from = 3, ?until = 5, ?k = 2, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(1, 0, 3, lathe, 3, 5)
- busy(2, 3, 6, lathe, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 5

### clash(1, 0, 3, 2, 4, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 3, ?machine = lathe, ?from = 3, ?until = 5, ?k = 2, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(1, 0, 3, lathe, 3, 5)
- busy(2, 4, 6, lathe, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 5

### clash(1, 0, 4, 2, 3, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = lathe, ?from = 4, ?until = 6, ?k = 2, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(1, 0, 4, lathe, 4, 6)
- busy(2, 3, 5, lathe, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 6

### busy(1, 0, 4, lathe, 4, 6)

Clause 13, line 46:

?job = 1, ?first = 0, ?second = 4, ?ready = 6, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2

- plan(1, 0, 4, 6)
- job(1, mill, 3, lathe, 2)

### clash(1, 0, 4, 2, 3, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = lathe, ?from = 4, ?until = 6, ?k = 2, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(1, 0, 4, lathe, 4, 6)
- busy(2, 3, 6, lathe, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 6

### clash(1, 0, 4, 2, 4, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = lathe, ?from = 4, ?until = 6, ?k = 2, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(1, 0, 4, lathe, 4, 6)
- busy(2, 4, 6, lathe, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 6

### clash(1, 0, 4, 3, 3, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 4, ?machine = lathe, ?from = 4, ?until = 6, ?k = 3, ?c = 3, ?d = 5, ?start = 5, ?end = 8

- busy(1, 0, 4, lathe, 4, 6)
- busy(3, 3, 5, lathe, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 6

### clash(1, 0, 5, 2, 4, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = lathe, ?from = 5, ?until = 7, ?k = 2, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(1, 0, 5, lathe, 5, 7)
- busy(2, 4, 6, lathe, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 7

### busy(1, 0, 5, lathe, 5, 7)

Clause 13, line 46:

?job = 1, ?first = 0, ?second = 5, ?ready = 7, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2

- plan(1, 0, 5, 7)
- job(1, mill, 3, lathe, 2)

### clash(1, 0, 5, 3, 3, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = lathe, ?from = 5, ?until = 7, ?k = 3, ?c = 3, ?d = 5, ?start = 5, ?end = 8

- busy(1, 0, 5, lathe, 5, 7)
- busy(3, 3, 5, lathe, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 7

### clash(1, 0, 5, 3, 3, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = lathe, ?from = 5, ?until = 7, ?k = 3, ?c = 3, ?d = 6, ?start = 6, ?end = 9

- busy(1, 0, 5, lathe, 5, 7)
- busy(3, 3, 6, lathe, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 6 \< 7

### busy(3, 3, 6, lathe, 6, 9)

Clause 13, line 46:

?job = 3, ?first = 3, ?second = 6, ?ready = 9, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 3, 6, 9)
- job(3, mill, 2, lathe, 3)

### clash(1, 0, 5, 3, 4, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 5, ?machine = lathe, ?from = 5, ?until = 7, ?k = 3, ?c = 4, ?d = 6, ?start = 6, ?end = 9

- busy(1, 0, 5, lathe, 5, 7)
- busy(3, 4, 6, lathe, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 6 \< 7

### busy(3, 4, 6, lathe, 6, 9)

Clause 13, line 46:

?job = 3, ?first = 4, ?second = 6, ?ready = 9, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 4, 6, 9)
- job(3, mill, 2, lathe, 3)

### clash(1, 0, 6, 3, 3, 5)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = lathe, ?from = 6, ?until = 8, ?k = 3, ?c = 3, ?d = 5, ?start = 5, ?end = 8

- busy(1, 0, 6, lathe, 6, 8)
- busy(3, 3, 5, lathe, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 6 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 8

### busy(1, 0, 6, lathe, 6, 8)

Clause 13, line 46:

?job = 1, ?first = 0, ?second = 6, ?ready = 8, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2

- plan(1, 0, 6, 8)
- job(1, mill, 3, lathe, 2)

### clash(1, 0, 6, 3, 3, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = lathe, ?from = 6, ?until = 8, ?k = 3, ?c = 3, ?d = 6, ?start = 6, ?end = 9

- busy(1, 0, 6, lathe, 6, 8)
- busy(3, 3, 6, lathe, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 6 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 6 \< 8

### clash(1, 0, 6, 3, 4, 6)

Clause 14, line 51:

?j = 1, ?a = 0, ?b = 6, ?machine = lathe, ?from = 6, ?until = 8, ?k = 3, ?c = 4, ?d = 6, ?start = 6, ?end = 9

- busy(1, 0, 6, lathe, 6, 8)
- busy(3, 4, 6, lathe, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 6 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 6 \< 8

### clash(1, 1, 4, 2, 3, 5)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = lathe, ?from = 4, ?until = 6, ?k = 2, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(1, 1, 4, lathe, 4, 6)
- busy(2, 3, 5, lathe, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 6

### busy(1, 1, 4, lathe, 4, 6)

Clause 13, line 46:

?job = 1, ?first = 1, ?second = 4, ?ready = 6, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2

- plan(1, 1, 4, 6)
- job(1, mill, 3, lathe, 2)

### clash(1, 1, 4, 2, 3, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = lathe, ?from = 4, ?until = 6, ?k = 2, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(1, 1, 4, lathe, 4, 6)
- busy(2, 3, 6, lathe, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 6

### clash(1, 1, 4, 2, 4, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 4, ?machine = lathe, ?from = 4, ?until = 6, ?k = 2, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(1, 1, 4, lathe, 4, 6)
- busy(2, 4, 6, lathe, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 6

### clash(1, 1, 5, 2, 4, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = lathe, ?from = 5, ?until = 7, ?k = 2, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(1, 1, 5, lathe, 5, 7)
- busy(2, 4, 6, lathe, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 7

### busy(1, 1, 5, lathe, 5, 7)

Clause 13, line 46:

?job = 1, ?first = 1, ?second = 5, ?ready = 7, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2

- plan(1, 1, 5, 7)
- job(1, mill, 3, lathe, 2)

### clash(1, 1, 5, 3, 4, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 5, ?machine = lathe, ?from = 5, ?until = 7, ?k = 3, ?c = 4, ?d = 6, ?start = 6, ?end = 9

- busy(1, 1, 5, lathe, 5, 7)
- busy(3, 4, 6, lathe, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 6 \< 7

### clash(1, 1, 6, 3, 4, 6)

Clause 14, line 51:

?j = 1, ?a = 1, ?b = 6, ?machine = lathe, ?from = 6, ?until = 8, ?k = 3, ?c = 4, ?d = 6, ?start = 6, ?end = 9

- busy(1, 1, 6, lathe, 6, 8)
- busy(3, 4, 6, lathe, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 6 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 6 \< 8

### busy(1, 1, 6, lathe, 6, 8)

Clause 13, line 46:

?job = 1, ?first = 1, ?second = 6, ?ready = 8, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2

- plan(1, 1, 6, 8)
- job(1, mill, 3, lathe, 2)

### clash(1, 2, 5, 2, 4, 6)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = lathe, ?from = 5, ?until = 7, ?k = 2, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(1, 2, 5, lathe, 5, 7)
- busy(2, 4, 6, lathe, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 2
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 7

### busy(1, 2, 5, lathe, 5, 7)

Clause 13, line 46:

?job = 1, ?first = 2, ?second = 5, ?ready = 7, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2

- plan(1, 2, 5, 7)
- job(1, mill, 3, lathe, 2)

### clash(1, 2, 5, 3, 0, 3)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = lathe, ?from = 5, ?until = 7, ?k = 3, ?c = 0, ?d = 3, ?start = 3, ?end = 6

- busy(1, 2, 5, lathe, 5, 7)
- busy(3, 0, 3, lathe, 3, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 7

### clash(1, 2, 5, 3, 0, 4)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = lathe, ?from = 5, ?until = 7, ?k = 3, ?c = 0, ?d = 4, ?start = 4, ?end = 7

- busy(1, 2, 5, lathe, 5, 7)
- busy(3, 0, 4, lathe, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 7

### clash(1, 2, 5, 3, 0, 5)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = lathe, ?from = 5, ?until = 7, ?k = 3, ?c = 0, ?d = 5, ?start = 5, ?end = 8

- busy(1, 2, 5, lathe, 5, 7)
- busy(3, 0, 5, lathe, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 7

### clash(1, 2, 5, 3, 0, 6)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 5, ?machine = lathe, ?from = 5, ?until = 7, ?k = 3, ?c = 0, ?d = 6, ?start = 6, ?end = 9

- busy(1, 2, 5, lathe, 5, 7)
- busy(3, 0, 6, lathe, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 6 \< 7

### busy(3, 0, 6, lathe, 6, 9)

Clause 13, line 46:

?job = 3, ?first = 0, ?second = 6, ?ready = 9, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 0, 6, 9)
- job(3, mill, 2, lathe, 3)

### clash(1, 2, 6, 3, 0, 4)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = lathe, ?from = 6, ?until = 8, ?k = 3, ?c = 0, ?d = 4, ?start = 4, ?end = 7

- busy(1, 2, 6, lathe, 6, 8)
- busy(3, 0, 4, lathe, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 6 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 8

### busy(1, 2, 6, lathe, 6, 8)

Clause 13, line 46:

?job = 1, ?first = 2, ?second = 6, ?ready = 8, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2

- plan(1, 2, 6, 8)
- job(1, mill, 3, lathe, 2)

### clash(1, 2, 6, 3, 0, 5)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = lathe, ?from = 6, ?until = 8, ?k = 3, ?c = 0, ?d = 5, ?start = 5, ?end = 8

- busy(1, 2, 6, lathe, 6, 8)
- busy(3, 0, 5, lathe, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 6 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 8

### clash(1, 2, 6, 3, 0, 6)

Clause 14, line 51:

?j = 1, ?a = 2, ?b = 6, ?machine = lathe, ?from = 6, ?until = 8, ?k = 3, ?c = 0, ?d = 6, ?start = 6, ?end = 9

- busy(1, 2, 6, lathe, 6, 8)
- busy(3, 0, 6, lathe, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 6 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 6 \< 8

### clash(1, 3, 6, 3, 0, 4)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = lathe, ?from = 6, ?until = 8, ?k = 3, ?c = 0, ?d = 4, ?start = 4, ?end = 7

- busy(1, 3, 6, lathe, 6, 8)
- busy(3, 0, 4, lathe, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 6 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 8

### busy(1, 3, 6, lathe, 6, 8)

Clause 13, line 46:

?job = 1, ?first = 3, ?second = 6, ?ready = 8, ?a = mill, ?hoursA = 3, ?b = lathe, ?hoursB = 2

- plan(1, 3, 6, 8)
- job(1, mill, 3, lathe, 2)

### clash(1, 3, 6, 3, 0, 5)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = lathe, ?from = 6, ?until = 8, ?k = 3, ?c = 0, ?d = 5, ?start = 5, ?end = 8

- busy(1, 3, 6, lathe, 6, 8)
- busy(3, 0, 5, lathe, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 6 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 8

### clash(1, 3, 6, 3, 0, 6)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = lathe, ?from = 6, ?until = 8, ?k = 3, ?c = 0, ?d = 6, ?start = 6, ?end = 9

- busy(1, 3, 6, lathe, 6, 8)
- busy(3, 0, 6, lathe, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 6 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 6 \< 8

### clash(1, 3, 6, 3, 1, 4)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = lathe, ?from = 6, ?until = 8, ?k = 3, ?c = 1, ?d = 4, ?start = 4, ?end = 7

- busy(1, 3, 6, lathe, 6, 8)
- busy(3, 1, 4, lathe, 4, 7)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 6 \< 7
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 8

### clash(1, 3, 6, 3, 1, 5)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = lathe, ?from = 6, ?until = 8, ?k = 3, ?c = 1, ?d = 5, ?start = 5, ?end = 8

- busy(1, 3, 6, lathe, 6, 8)
- busy(3, 1, 5, lathe, 5, 8)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 6 \< 8
- ?start must be a number or a date
- ?until must be a number or a date
- 5 \< 8

### clash(1, 3, 6, 3, 1, 6)

Clause 14, line 51:

?j = 1, ?a = 3, ?b = 6, ?machine = lathe, ?from = 6, ?until = 8, ?k = 3, ?c = 1, ?d = 6, ?start = 6, ?end = 9

- busy(1, 3, 6, lathe, 6, 8)
- busy(3, 1, 6, lathe, 6, 9)
- ?j must be a number or a date
- ?k must be a number or a date
- 1 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 6 \< 9
- ?start must be a number or a date
- ?until must be a number or a date
- 6 \< 8

### busy(3, 1, 6, lathe, 6, 9)

Clause 13, line 46:

?job = 3, ?first = 1, ?second = 6, ?ready = 9, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 1, 6, 9)
- job(3, mill, 2, lathe, 3)

### clash(2, 0, 2, 3, 1, 3)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 2, ?machine = mill, ?from = 2, ?until = 6, ?k = 3, ?c = 1, ?d = 3, ?start = 1, ?end = 3

- busy(2, 0, 2, mill, 2, 6)
- busy(3, 1, 3, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 6

### clash(2, 0, 2, 3, 1, 4)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 2, ?machine = mill, ?from = 2, ?until = 6, ?k = 3, ?c = 1, ?d = 4, ?start = 1, ?end = 3

- busy(2, 0, 2, mill, 2, 6)
- busy(3, 1, 4, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 6

### clash(2, 0, 2, 3, 1, 5)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 2, ?machine = mill, ?from = 2, ?until = 6, ?k = 3, ?c = 1, ?d = 5, ?start = 1, ?end = 3

- busy(2, 0, 2, mill, 2, 6)
- busy(3, 1, 5, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 6

### clash(2, 0, 2, 3, 1, 6)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 2, ?machine = mill, ?from = 2, ?until = 6, ?k = 3, ?c = 1, ?d = 6, ?start = 1, ?end = 3

- busy(2, 0, 2, mill, 2, 6)
- busy(3, 1, 6, mill, 1, 3)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 3
- ?start must be a number or a date
- ?until must be a number or a date
- 1 \< 6

### clash(2, 0, 2, 3, 2, 4)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 2, ?machine = mill, ?from = 2, ?until = 6, ?k = 3, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(2, 0, 2, mill, 2, 6)
- busy(3, 2, 4, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 6

### clash(2, 0, 2, 3, 2, 5)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 2, ?machine = mill, ?from = 2, ?until = 6, ?k = 3, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(2, 0, 2, mill, 2, 6)
- busy(3, 2, 5, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 6

### clash(2, 0, 2, 3, 2, 6)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 2, ?machine = mill, ?from = 2, ?until = 6, ?k = 3, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(2, 0, 2, mill, 2, 6)
- busy(3, 2, 6, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 6

### clash(2, 0, 2, 3, 3, 5)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 2, ?machine = mill, ?from = 2, ?until = 6, ?k = 3, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(2, 0, 2, mill, 2, 6)
- busy(3, 3, 5, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 6

### clash(2, 0, 2, 3, 3, 6)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 2, ?machine = mill, ?from = 2, ?until = 6, ?k = 3, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(2, 0, 2, mill, 2, 6)
- busy(3, 3, 6, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 6

### clash(2, 0, 2, 3, 4, 6)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 2, ?machine = mill, ?from = 2, ?until = 6, ?k = 3, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(2, 0, 2, mill, 2, 6)
- busy(3, 4, 6, mill, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 2 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 6

### clash(2, 0, 3, 3, 2, 4)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 3, ?machine = mill, ?from = 3, ?until = 7, ?k = 3, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(2, 0, 3, mill, 3, 7)
- busy(3, 2, 4, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 7

### clash(2, 0, 3, 3, 2, 5)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 3, ?machine = mill, ?from = 3, ?until = 7, ?k = 3, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(2, 0, 3, mill, 3, 7)
- busy(3, 2, 5, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 7

### clash(2, 0, 3, 3, 2, 6)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 3, ?machine = mill, ?from = 3, ?until = 7, ?k = 3, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(2, 0, 3, mill, 3, 7)
- busy(3, 2, 6, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 7

### clash(2, 0, 3, 3, 3, 5)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 3, ?machine = mill, ?from = 3, ?until = 7, ?k = 3, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(2, 0, 3, mill, 3, 7)
- busy(3, 3, 5, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 7

### clash(2, 0, 3, 3, 3, 6)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 3, ?machine = mill, ?from = 3, ?until = 7, ?k = 3, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(2, 0, 3, mill, 3, 7)
- busy(3, 3, 6, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 7

### clash(2, 0, 3, 3, 4, 6)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 3, ?machine = mill, ?from = 3, ?until = 7, ?k = 3, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(2, 0, 3, mill, 3, 7)
- busy(3, 4, 6, mill, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 7

### clash(2, 0, 4, 3, 3, 5)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 4, ?machine = mill, ?from = 4, ?until = 8, ?k = 3, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(2, 0, 4, mill, 4, 8)
- busy(3, 3, 5, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 8

### clash(2, 0, 4, 3, 3, 6)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 4, ?machine = mill, ?from = 4, ?until = 8, ?k = 3, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(2, 0, 4, mill, 4, 8)
- busy(3, 3, 6, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 8

### clash(2, 0, 4, 3, 4, 6)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 4, ?machine = mill, ?from = 4, ?until = 8, ?k = 3, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(2, 0, 4, mill, 4, 8)
- busy(3, 4, 6, mill, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 8

### clash(2, 0, 5, 3, 4, 6)

Clause 14, line 51:

?j = 2, ?a = 0, ?b = 5, ?machine = mill, ?from = 5, ?until = 9, ?k = 3, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(2, 0, 5, mill, 5, 9)
- busy(3, 4, 6, mill, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 9

### clash(2, 1, 3, 3, 2, 4)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 3, ?machine = mill, ?from = 3, ?until = 7, ?k = 3, ?c = 2, ?d = 4, ?start = 2, ?end = 4

- busy(2, 1, 3, mill, 3, 7)
- busy(3, 2, 4, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 7

### clash(2, 1, 3, 3, 2, 5)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 3, ?machine = mill, ?from = 3, ?until = 7, ?k = 3, ?c = 2, ?d = 5, ?start = 2, ?end = 4

- busy(2, 1, 3, mill, 3, 7)
- busy(3, 2, 5, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 7

### clash(2, 1, 3, 3, 2, 6)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 3, ?machine = mill, ?from = 3, ?until = 7, ?k = 3, ?c = 2, ?d = 6, ?start = 2, ?end = 4

- busy(2, 1, 3, mill, 3, 7)
- busy(3, 2, 6, mill, 2, 4)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 4
- ?start must be a number or a date
- ?until must be a number or a date
- 2 \< 7

### clash(2, 1, 3, 3, 3, 5)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 3, ?machine = mill, ?from = 3, ?until = 7, ?k = 3, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(2, 1, 3, mill, 3, 7)
- busy(3, 3, 5, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 7

### clash(2, 1, 3, 3, 3, 6)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 3, ?machine = mill, ?from = 3, ?until = 7, ?k = 3, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(2, 1, 3, mill, 3, 7)
- busy(3, 3, 6, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 7

### clash(2, 1, 3, 3, 4, 6)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 3, ?machine = mill, ?from = 3, ?until = 7, ?k = 3, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(2, 1, 3, mill, 3, 7)
- busy(3, 4, 6, mill, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 3 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 7

### clash(2, 1, 4, 3, 3, 5)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 4, ?machine = mill, ?from = 4, ?until = 8, ?k = 3, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(2, 1, 4, mill, 4, 8)
- busy(3, 3, 5, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 8

### clash(2, 1, 4, 3, 3, 6)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 4, ?machine = mill, ?from = 4, ?until = 8, ?k = 3, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(2, 1, 4, mill, 4, 8)
- busy(3, 3, 6, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 8

### clash(2, 1, 4, 3, 4, 6)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 4, ?machine = mill, ?from = 4, ?until = 8, ?k = 3, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(2, 1, 4, mill, 4, 8)
- busy(3, 4, 6, mill, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 8

### clash(2, 1, 5, 3, 4, 6)

Clause 14, line 51:

?j = 2, ?a = 1, ?b = 5, ?machine = mill, ?from = 5, ?until = 9, ?k = 3, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(2, 1, 5, mill, 5, 9)
- busy(3, 4, 6, mill, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 9

### clash(2, 2, 4, 3, 3, 5)

Clause 14, line 51:

?j = 2, ?a = 2, ?b = 4, ?machine = mill, ?from = 4, ?until = 8, ?k = 3, ?c = 3, ?d = 5, ?start = 3, ?end = 5

- busy(2, 2, 4, mill, 4, 8)
- busy(3, 3, 5, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 8

### clash(2, 2, 4, 3, 3, 6)

Clause 14, line 51:

?j = 2, ?a = 2, ?b = 4, ?machine = mill, ?from = 4, ?until = 8, ?k = 3, ?c = 3, ?d = 6, ?start = 3, ?end = 5

- busy(2, 2, 4, mill, 4, 8)
- busy(3, 3, 6, mill, 3, 5)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 5
- ?start must be a number or a date
- ?until must be a number or a date
- 3 \< 8

### clash(2, 2, 4, 3, 4, 6)

Clause 14, line 51:

?j = 2, ?a = 2, ?b = 4, ?machine = mill, ?from = 4, ?until = 8, ?k = 3, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(2, 2, 4, mill, 4, 8)
- busy(3, 4, 6, mill, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 4 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 8

### clash(2, 2, 5, 3, 4, 6)

Clause 14, line 51:

?j = 2, ?a = 2, ?b = 5, ?machine = mill, ?from = 5, ?until = 9, ?k = 3, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(2, 2, 5, mill, 5, 9)
- busy(3, 4, 6, mill, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 9

### clash(2, 3, 5, 3, 4, 6)

Clause 14, line 51:

?j = 2, ?a = 3, ?b = 5, ?machine = mill, ?from = 5, ?until = 9, ?k = 3, ?c = 4, ?d = 6, ?start = 4, ?end = 6

- busy(2, 3, 5, mill, 5, 9)
- busy(3, 4, 6, mill, 4, 6)
- ?j must be a number or a date
- ?k must be a number or a date
- 2 \< 3
- ?from must be a number or a date
- ?end must be a number or a date
- 5 \< 6
- ?start must be a number or a date
- ?until must be a number or a date
- 4 \< 9

### busy(2, 0, 2, lathe, 0, 2)

Clause 12, line 40:

?job = 2, ?first = 0, ?second = 2, ?ready = 6, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 2

- plan(2, 0, 2, 6)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 2 = 0 + 2

### busy(2, 0, 3, lathe, 0, 2)

Clause 12, line 40:

?job = 2, ?first = 0, ?second = 3, ?ready = 7, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 2

- plan(2, 0, 3, 7)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 2 = 0 + 2

### busy(2, 0, 4, lathe, 0, 2)

Clause 12, line 40:

?job = 2, ?first = 0, ?second = 4, ?ready = 8, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 2

- plan(2, 0, 4, 8)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 2 = 0 + 2

### busy(2, 0, 5, lathe, 0, 2)

Clause 12, line 40:

?job = 2, ?first = 0, ?second = 5, ?ready = 9, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 2

- plan(2, 0, 5, 9)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 2 = 0 + 2

### busy(2, 0, 6, lathe, 0, 2)

Clause 12, line 40:

?job = 2, ?first = 0, ?second = 6, ?ready = 10, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4, ?end = 2

- plan(2, 0, 6, 10)
- job(2, lathe, 2, mill, 4)
- ?first must be a number
- ?hoursA must be a number
- 2 = 0 + 2

### busy(2, 0, 6, mill, 6, 10)

Clause 13, line 46:

?job = 2, ?first = 0, ?second = 6, ?ready = 10, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 0, 6, 10)
- job(2, lathe, 2, mill, 4)

### busy(2, 1, 6, mill, 6, 10)

Clause 13, line 46:

?job = 2, ?first = 1, ?second = 6, ?ready = 10, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 1, 6, 10)
- job(2, lathe, 2, mill, 4)

### busy(2, 2, 6, mill, 6, 10)

Clause 13, line 46:

?job = 2, ?first = 2, ?second = 6, ?ready = 10, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 2, 6, 10)
- job(2, lathe, 2, mill, 4)

### busy(2, 3, 6, mill, 6, 10)

Clause 13, line 46:

?job = 2, ?first = 3, ?second = 6, ?ready = 10, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 3, 6, 10)
- job(2, lathe, 2, mill, 4)

### busy(2, 4, 6, mill, 6, 10)

Clause 13, line 46:

?job = 2, ?first = 4, ?second = 6, ?ready = 10, ?a = lathe, ?hoursA = 2, ?b = mill, ?hoursB = 4

- plan(2, 4, 6, 10)
- job(2, lathe, 2, mill, 4)

### busy(3, 2, 6, lathe, 6, 9)

Clause 13, line 46:

?job = 3, ?first = 2, ?second = 6, ?ready = 9, ?a = mill, ?hoursA = 2, ?b = lathe, ?hoursB = 3

- plan(3, 2, 6, 9)
- job(3, mill, 2, lathe, 3)

### question 2(9, \[0, 3\], \[0, 5\], \[3, 5\])

Clause 22, line 92:

?ready = 9, ?one = \[0, 3\], ?two = \[0, 5\], ?three = \[3, 5\]

- optimal(9, \[0, 3\], \[0, 5\], \[3, 5\])

### optimal(9, \[0, 3\], \[0, 5\], \[3, 5\])

Clause 18, line 80:

?ready = 9, ?one = \[0, 3\], ?two = \[0, 5\], ?three = \[3, 5\]

- best(9)
- schedule(9, \[0, 3\], \[0, 5\], \[3, 5\])

### question 2(9, \[0, 3\], \[0, 5\], \[3, 6\])

Clause 22, line 92:

?ready = 9, ?one = \[0, 3\], ?two = \[0, 5\], ?three = \[3, 6\]

- optimal(9, \[0, 3\], \[0, 5\], \[3, 6\])

### optimal(9, \[0, 3\], \[0, 5\], \[3, 6\])

Clause 18, line 80:

?ready = 9, ?one = \[0, 3\], ?two = \[0, 5\], ?three = \[3, 6\]

- best(9)
- schedule(9, \[0, 3\], \[0, 5\], \[3, 6\])

### question 2(9, \[0, 3\], \[1, 5\], \[3, 5\])

Clause 22, line 92:

?ready = 9, ?one = \[0, 3\], ?two = \[1, 5\], ?three = \[3, 5\]

- optimal(9, \[0, 3\], \[1, 5\], \[3, 5\])

### optimal(9, \[0, 3\], \[1, 5\], \[3, 5\])

Clause 18, line 80:

?ready = 9, ?one = \[0, 3\], ?two = \[1, 5\], ?three = \[3, 5\]

- best(9)
- schedule(9, \[0, 3\], \[1, 5\], \[3, 5\])

### question 2(9, \[0, 3\], \[1, 5\], \[3, 6\])

Clause 22, line 92:

?ready = 9, ?one = \[0, 3\], ?two = \[1, 5\], ?three = \[3, 6\]

- optimal(9, \[0, 3\], \[1, 5\], \[3, 6\])

### optimal(9, \[0, 3\], \[1, 5\], \[3, 6\])

Clause 18, line 80:

?ready = 9, ?one = \[0, 3\], ?two = \[1, 5\], ?three = \[3, 6\]

- best(9)
- schedule(9, \[0, 3\], \[1, 5\], \[3, 6\])

### question 2(9, \[0, 4\], \[0, 5\], \[3, 6\])

Clause 22, line 92:

?ready = 9, ?one = \[0, 4\], ?two = \[0, 5\], ?three = \[3, 6\]

- optimal(9, \[0, 4\], \[0, 5\], \[3, 6\])

### optimal(9, \[0, 4\], \[0, 5\], \[3, 6\])

Clause 18, line 80:

?ready = 9, ?one = \[0, 4\], ?two = \[0, 5\], ?three = \[3, 6\]

- best(9)
- schedule(9, \[0, 4\], \[0, 5\], \[3, 6\])

### question 2(9, \[0, 4\], \[1, 5\], \[3, 6\])

Clause 22, line 92:

?ready = 9, ?one = \[0, 4\], ?two = \[1, 5\], ?three = \[3, 6\]

- optimal(9, \[0, 4\], \[1, 5\], \[3, 6\])

### optimal(9, \[0, 4\], \[1, 5\], \[3, 6\])

Clause 18, line 80:

?ready = 9, ?one = \[0, 4\], ?two = \[1, 5\], ?three = \[3, 6\]

- best(9)
- schedule(9, \[0, 4\], \[1, 5\], \[3, 6\])

### question 2(9, \[0, 4\], \[2, 5\], \[3, 6\])

Clause 22, line 92:

?ready = 9, ?one = \[0, 4\], ?two = \[2, 5\], ?three = \[3, 6\]

- optimal(9, \[0, 4\], \[2, 5\], \[3, 6\])

### optimal(9, \[0, 4\], \[2, 5\], \[3, 6\])

Clause 18, line 80:

?ready = 9, ?one = \[0, 4\], ?two = \[2, 5\], ?three = \[3, 6\]

- best(9)
- schedule(9, \[0, 4\], \[2, 5\], \[3, 6\])

### question 2(9, \[2, 5\], \[0, 5\], \[0, 2\])

Clause 22, line 92:

?ready = 9, ?one = \[2, 5\], ?two = \[0, 5\], ?three = \[0, 2\]

- optimal(9, \[2, 5\], \[0, 5\], \[0, 2\])

### optimal(9, \[2, 5\], \[0, 5\], \[0, 2\])

Clause 18, line 80:

?ready = 9, ?one = \[2, 5\], ?two = \[0, 5\], ?three = \[0, 2\]

- best(9)
- schedule(9, \[2, 5\], \[0, 5\], \[0, 2\])

### question 2(9, \[2, 6\], \[0, 5\], \[0, 2\])

Clause 22, line 92:

?ready = 9, ?one = \[2, 6\], ?two = \[0, 5\], ?three = \[0, 2\]

- optimal(9, \[2, 6\], \[0, 5\], \[0, 2\])

### optimal(9, \[2, 6\], \[0, 5\], \[0, 2\])

Clause 18, line 80:

?ready = 9, ?one = \[2, 6\], ?two = \[0, 5\], ?three = \[0, 2\]

- best(9)
- schedule(9, \[2, 6\], \[0, 5\], \[0, 2\])

### question 2(9, \[2, 6\], \[0, 5\], \[0, 3\])

Clause 22, line 92:

?ready = 9, ?one = \[2, 6\], ?two = \[0, 5\], ?three = \[0, 3\]

- optimal(9, \[2, 6\], \[0, 5\], \[0, 3\])

### optimal(9, \[2, 6\], \[0, 5\], \[0, 3\])

Clause 18, line 80:

?ready = 9, ?one = \[2, 6\], ?two = \[0, 5\], ?three = \[0, 3\]

- best(9)
- schedule(9, \[2, 6\], \[0, 5\], \[0, 3\])

### question 2(9, \[2, 6\], \[1, 5\], \[0, 3\])

Clause 22, line 92:

?ready = 9, ?one = \[2, 6\], ?two = \[1, 5\], ?three = \[0, 3\]

- optimal(9, \[2, 6\], \[1, 5\], \[0, 3\])

### optimal(9, \[2, 6\], \[1, 5\], \[0, 3\])

Clause 18, line 80:

?ready = 9, ?one = \[2, 6\], ?two = \[1, 5\], ?three = \[0, 3\]

- best(9)
- schedule(9, \[2, 6\], \[1, 5\], \[0, 3\])

### question 3(35)

Clause 24, line 93:

?number = 35

- plans(35)

### plans(35)

Clause 19, line 85:

?ready = ?E, ?one = ?F, ?two = ?G, ?three = ?H, `List0` = \[\[9, \[0, 3\], \[0, 5\], \[3, 5\]\], \[9, \[0, 3\], \[0, 5\], \[3, 6\]\], \[9, \[0, 3\], \[1, 5\], \[3, 5\]\], \[9, \[0, 3\], \[1, 5\], \[3, 6\]\], \[9, \[0, 4\], \[0, 5\], \[3, 6\]\], \[9, \[0, 4\], \[1, 5\], \[3, 6\]\], \[9, \[0, 4\], \[2, 5\], \[3, 6\]\], \[9, \[2, 5\], \[0, 5\], \[0, 2\]\], \[9, \[2, 6\], \[0, 5\], \[0, 2\]\], \[9, \[2, 6\], \[0, 5\], \[0, 3\]\], \[9, \[2, 6\], \[1, 5\], \[0, 3\]\], \[10, \[0, 3\], \[0, 6\], \[3, 5\]\], \[10, \[0, 3\], \[0, 6\], \[3, 6\]\], \[10, \[0, 3\], \[0, 6\], \[4, 6\]\], \[10, \[0, 3\], \[1, 6\], \[3, 5\]\], \[10, \[0, 3\], \[1, 6\], \[3, 6\]\], \[10, \[0, 3\], \[1, 6\], \[4, 6\]\], \[10, \[0, 4\], \[0, 6\], \[3, 6\]\], \[10, \[0, 4\], \[0, 6\], \[4, 6\]\], \[10, \[0, 4\], \[1, 6\], \[3, 6\]\], \[10, \[0, 4\], \[1, 6\], \[4, 6\]\], \[10, \[0, 4\], \[2, 6\], \[3, 6\]\], \[10, \[0, 4\], \[2, 6\], \[4, 6\]\], \[10, \[1, 4\], \[0, 6\], \[4, 6\]\], \[10, \[1, 4\], \[1, 6\], \[4, 6\]\], \[10, \[1, 4\], \[2, 6\], \[4, 6\]\], \[10, \[2, 5\], \[0, 6\], \[0, 2\]\], \[10, \[2, 6\], \[0, 6\], \[0, 2\]\], \[10, \[2, 6\], \[0, 6\], \[0, 3\]\], \[10, \[2, 6\], \[1, 6\], \[0, 3\]\], \[10, \[3, 6\], \[0, 6\], \[0, 2\]\], \[10, \[3, 6\], \[0, 6\], \[0, 3\]\], \[10, \[3, 6\], \[0, 6\], \[1, 3\]\], \[10, \[3, 6\], \[1, 6\], \[0, 3\]\], \[10, \[3, 6\], \[1, 6\], \[1, 3\]\]\], ?number = 35

- every \[?E, ?F, ?G, ?H\] for schedule(?E, ?F, ?G, ?H): \[\[9, \[0, 3\], \[0, 5\], \[3, 5\]\], \[9, \[0, 3\], \[0, 5\], \[3, 6\]\], \[9, \[0, 3\], \[1, 5\], \[3, 5\]\], \[9, \[0, 3\], \[1, 5\], \[3, 6\]\], \[9, \[0, 4\], \[0, 5\], \[3, 6\]\], \[9, \[0, 4\], \[1, 5\], \[3, 6\]\], \[9, \[0, 4\], \[2, 5\], \[3, 6\]\], \[9, \[2, 5\], \[0, 5\], \[0, 2\]\], \[9, \[2, 6\], \[0, 5\], \[0, 2\]\], \[9, \[2, 6\], \[0, 5\], \[0, 3\]\], \[9, \[2, 6\], \[1, 5\], \[0, 3\]\], \[10, \[0, 3\], \[0, 6\], \[3, 5\]\], \[10, \[0, 3\], \[0, 6\], \[3, 6\]\], \[10, \[0, 3\], \[0, 6\], \[4, 6\]\], \[10, \[0, 3\], \[1, 6\], \[3, 5\]\], \[10, \[0, 3\], \[1, 6\], \[3, 6\]\], \[10, \[0, 3\], \[1, 6\], \[4, 6\]\], \[10, \[0, 4\], \[0, 6\], \[3, 6\]\], \[10, \[0, 4\], \[0, 6\], \[4, 6\]\], \[10, \[0, 4\], \[1, 6\], \[3, 6\]\], \[10, \[0, 4\], \[1, 6\], \[4, 6\]\], \[10, \[0, 4\], \[2, 6\], \[3, 6\]\], \[10, \[0, 4\], \[2, 6\], \[4, 6\]\], \[10, \[1, 4\], \[0, 6\], \[4, 6\]\], \[10, \[1, 4\], \[1, 6\], \[4, 6\]\], \[10, \[1, 4\], \[2, 6\], \[4, 6\]\], \[10, \[2, 5\], \[0, 6\], \[0, 2\]\], \[10, \[2, 6\], \[0, 6\], \[0, 2\]\], \[10, \[2, 6\], \[0, 6\], \[0, 3\]\], \[10, \[2, 6\], \[1, 6\], \[0, 3\]\], \[10, \[3, 6\], \[0, 6\], \[0, 2\]\], \[10, \[3, 6\], \[0, 6\], \[0, 3\]\], \[10, \[3, 6\], \[0, 6\], \[1, 3\]\], \[10, \[3, 6\], \[1, 6\], \[0, 3\]\], \[10, \[3, 6\], \[1, 6\], \[1, 3\]\]\]
- 35 = count(\[\[9, \[0, 3\], \[0, 5\], \[3, 5\]\], \[9, \[0, 3\], \[0, 5\], \[3, 6\]\], \[9, \[0, 3\], \[1, 5\], \[3, 5\]\], \[9, \[0, 3\], \[1, 5\], \[3, 6\]\], \[9, \[0, 4\], \[0, 5\], \[3, 6\]\], \[9, \[0, 4\], \[1, 5\], \[3, 6\]\], \[9, \[0, 4\], \[2, 5\], \[3, 6\]\], \[9, \[2, 5\], \[0, 5\], \[0, 2\]\], \[9, \[2, 6\], \[0, 5\], \[0, 2\]\], \[9, \[2, 6\], \[0, 5\], \[0, 3\]\], \[9, \[2, 6\], \[1, 5\], \[0, 3\]\], \[10, \[0, 3\], \[0, 6\], \[3, 5\]\], \[10, \[0, 3\], \[0, 6\], \[3, 6\]\], \[10, \[0, 3\], \[0, 6\], \[4, 6\]\], \[10, \[0, 3\], \[1, 6\], \[3, 5\]\], \[10, \[0, 3\], \[1, 6\], \[3, 6\]\], \[10, \[0, 3\], \[1, 6\], \[4, 6\]\], \[10, \[0, 4\], \[0, 6\], \[3, 6\]\], \[10, \[0, 4\], \[0, 6\], \[4, 6\]\], \[10, \[0, 4\], \[1, 6\], \[3, 6\]\], \[10, \[0, 4\], \[1, 6\], \[4, 6\]\], \[10, \[0, 4\], \[2, 6\], \[3, 6\]\], \[10, \[0, 4\], \[2, 6\], \[4, 6\]\], \[10, \[1, 4\], \[0, 6\], \[4, 6\]\], \[10, \[1, 4\], \[1, 6\], \[4, 6\]\], \[10, \[1, 4\], \[2, 6\], \[4, 6\]\], \[10, \[2, 5\], \[0, 6\], \[0, 2\]\], \[10, \[2, 6\], \[0, 6\], \[0, 2\]\], \[10, \[2, 6\], \[0, 6\], \[0, 3\]\], \[10, \[2, 6\], \[1, 6\], \[0, 3\]\], \[10, \[3, 6\], \[0, 6\], \[0, 2\]\], \[10, \[3, 6\], \[0, 6\], \[0, 3\]\], \[10, \[3, 6\], \[0, 6\], \[1, 3\]\], \[10, \[3, 6\], \[1, 6\], \[0, 3\]\], \[10, \[3, 6\], \[1, 6\], \[1, 3\]\]\])

### check 1 holds(9)

Clause 26, line 99:

?ready = 9, ?a = 3, ?m = lathe, ?x = 2, ?n = lathe, ?y = 2, ?b = 4, ?c = 2, ?o = lathe, ?z = 3

- best(9)
- job(1, mill, 3, lathe, 2)
- job(2, lathe, 2, mill, 4)
- job(3, mill, 2, lathe, 3)
- ?ready must be a number
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 9 \>= 3 + 4 + 2

### check 2 holds(9, 0, 3, 0, 5, 3, 5)

Clause 30, line 108:

?ready = 9, ?a = 0, ?b = 3, ?c = 0, ?d = 5, ?e = 3, ?f = 5

- optimal(9, \[0, 3\], \[0, 5\], \[3, 5\])
- hour(0)
- ?d must be a number
- ?a must be a number
- (5 - 0 - 3) \* (0 - 5 - 4) \<= 0
- ?e must be a number
- (3 - 0 - 3) \* (0 - 3 - 2) \<= 0
- (3 - 5 - 4) \* (5 - 3 - 2) \<= 0
- ?c must be a number
- ?b must be a number
- (0 - 3 - 2) \* (3 - 0 - 2) \<= 0
- ?f must be a number
- (5 - 3 - 2) \* (3 - 5 - 3) \<= 0
- (5 - 0 - 2) \* (0 - 5 - 3) \<= 0

### check 2 holds(9, 0, 3, 0, 5, 3, 6)

Clause 30, line 108:

?ready = 9, ?a = 0, ?b = 3, ?c = 0, ?d = 5, ?e = 3, ?f = 6

- optimal(9, \[0, 3\], \[0, 5\], \[3, 6\])
- hour(0)
- ?d must be a number
- ?a must be a number
- (5 - 0 - 3) \* (0 - 5 - 4) \<= 0
- ?e must be a number
- (3 - 0 - 3) \* (0 - 3 - 2) \<= 0
- (3 - 5 - 4) \* (5 - 3 - 2) \<= 0
- ?c must be a number
- ?b must be a number
- (0 - 3 - 2) \* (3 - 0 - 2) \<= 0
- ?f must be a number
- (6 - 3 - 2) \* (3 - 6 - 3) \<= 0
- (6 - 0 - 2) \* (0 - 6 - 3) \<= 0

### check 2 holds(9, 0, 3, 1, 5, 3, 5)

Clause 30, line 108:

?ready = 9, ?a = 0, ?b = 3, ?c = 1, ?d = 5, ?e = 3, ?f = 5

- optimal(9, \[0, 3\], \[1, 5\], \[3, 5\])
- hour(0)
- ?d must be a number
- ?a must be a number
- (5 - 0 - 3) \* (0 - 5 - 4) \<= 0
- ?e must be a number
- (3 - 0 - 3) \* (0 - 3 - 2) \<= 0
- (3 - 5 - 4) \* (5 - 3 - 2) \<= 0
- ?c must be a number
- ?b must be a number
- (1 - 3 - 2) \* (3 - 1 - 2) \<= 0
- ?f must be a number
- (5 - 3 - 2) \* (3 - 5 - 3) \<= 0
- (5 - 1 - 2) \* (1 - 5 - 3) \<= 0

### check 2 holds(9, 0, 3, 1, 5, 3, 6)

Clause 30, line 108:

?ready = 9, ?a = 0, ?b = 3, ?c = 1, ?d = 5, ?e = 3, ?f = 6

- optimal(9, \[0, 3\], \[1, 5\], \[3, 6\])
- hour(0)
- ?d must be a number
- ?a must be a number
- (5 - 0 - 3) \* (0 - 5 - 4) \<= 0
- ?e must be a number
- (3 - 0 - 3) \* (0 - 3 - 2) \<= 0
- (3 - 5 - 4) \* (5 - 3 - 2) \<= 0
- ?c must be a number
- ?b must be a number
- (1 - 3 - 2) \* (3 - 1 - 2) \<= 0
- ?f must be a number
- (6 - 3 - 2) \* (3 - 6 - 3) \<= 0
- (6 - 1 - 2) \* (1 - 6 - 3) \<= 0

### check 2 holds(9, 0, 4, 0, 5, 3, 6)

Clause 30, line 108:

?ready = 9, ?a = 0, ?b = 4, ?c = 0, ?d = 5, ?e = 3, ?f = 6

- optimal(9, \[0, 4\], \[0, 5\], \[3, 6\])
- hour(0)
- ?d must be a number
- ?a must be a number
- (5 - 0 - 3) \* (0 - 5 - 4) \<= 0
- ?e must be a number
- (3 - 0 - 3) \* (0 - 3 - 2) \<= 0
- (3 - 5 - 4) \* (5 - 3 - 2) \<= 0
- ?c must be a number
- ?b must be a number
- (0 - 4 - 2) \* (4 - 0 - 2) \<= 0
- ?f must be a number
- (6 - 4 - 2) \* (4 - 6 - 3) \<= 0
- (6 - 0 - 2) \* (0 - 6 - 3) \<= 0

### check 2 holds(9, 0, 4, 1, 5, 3, 6)

Clause 30, line 108:

?ready = 9, ?a = 0, ?b = 4, ?c = 1, ?d = 5, ?e = 3, ?f = 6

- optimal(9, \[0, 4\], \[1, 5\], \[3, 6\])
- hour(0)
- ?d must be a number
- ?a must be a number
- (5 - 0 - 3) \* (0 - 5 - 4) \<= 0
- ?e must be a number
- (3 - 0 - 3) \* (0 - 3 - 2) \<= 0
- (3 - 5 - 4) \* (5 - 3 - 2) \<= 0
- ?c must be a number
- ?b must be a number
- (1 - 4 - 2) \* (4 - 1 - 2) \<= 0
- ?f must be a number
- (6 - 4 - 2) \* (4 - 6 - 3) \<= 0
- (6 - 1 - 2) \* (1 - 6 - 3) \<= 0

### check 2 holds(9, 0, 4, 2, 5, 3, 6)

Clause 30, line 108:

?ready = 9, ?a = 0, ?b = 4, ?c = 2, ?d = 5, ?e = 3, ?f = 6

- optimal(9, \[0, 4\], \[2, 5\], \[3, 6\])
- hour(0)
- ?d must be a number
- ?a must be a number
- (5 - 0 - 3) \* (0 - 5 - 4) \<= 0
- ?e must be a number
- (3 - 0 - 3) \* (0 - 3 - 2) \<= 0
- (3 - 5 - 4) \* (5 - 3 - 2) \<= 0
- ?c must be a number
- ?b must be a number
- (2 - 4 - 2) \* (4 - 2 - 2) \<= 0
- ?f must be a number
- (6 - 4 - 2) \* (4 - 6 - 3) \<= 0
- (6 - 2 - 2) \* (2 - 6 - 3) \<= 0

### check 2 holds(9, 2, 5, 0, 5, 0, 2)

Clause 30, line 108:

?ready = 9, ?a = 2, ?b = 5, ?c = 0, ?d = 5, ?e = 0, ?f = 2

- optimal(9, \[2, 5\], \[0, 5\], \[0, 2\])
- hour(2)
- ?d must be a number
- ?a must be a number
- (5 - 2 - 3) \* (2 - 5 - 4) \<= 0
- ?e must be a number
- (0 - 2 - 3) \* (2 - 0 - 2) \<= 0
- (0 - 5 - 4) \* (5 - 0 - 2) \<= 0
- ?c must be a number
- ?b must be a number
- (0 - 5 - 2) \* (5 - 0 - 2) \<= 0
- ?f must be a number
- (2 - 5 - 2) \* (5 - 2 - 3) \<= 0
- (2 - 0 - 2) \* (0 - 2 - 3) \<= 0

### check 2 holds(9, 2, 6, 0, 5, 0, 2)

Clause 30, line 108:

?ready = 9, ?a = 2, ?b = 6, ?c = 0, ?d = 5, ?e = 0, ?f = 2

- optimal(9, \[2, 6\], \[0, 5\], \[0, 2\])
- hour(2)
- ?d must be a number
- ?a must be a number
- (5 - 2 - 3) \* (2 - 5 - 4) \<= 0
- ?e must be a number
- (0 - 2 - 3) \* (2 - 0 - 2) \<= 0
- (0 - 5 - 4) \* (5 - 0 - 2) \<= 0
- ?c must be a number
- ?b must be a number
- (0 - 6 - 2) \* (6 - 0 - 2) \<= 0
- ?f must be a number
- (2 - 6 - 2) \* (6 - 2 - 3) \<= 0
- (2 - 0 - 2) \* (0 - 2 - 3) \<= 0

### check 2 holds(9, 2, 6, 0, 5, 0, 3)

Clause 30, line 108:

?ready = 9, ?a = 2, ?b = 6, ?c = 0, ?d = 5, ?e = 0, ?f = 3

- optimal(9, \[2, 6\], \[0, 5\], \[0, 3\])
- hour(2)
- ?d must be a number
- ?a must be a number
- (5 - 2 - 3) \* (2 - 5 - 4) \<= 0
- ?e must be a number
- (0 - 2 - 3) \* (2 - 0 - 2) \<= 0
- (0 - 5 - 4) \* (5 - 0 - 2) \<= 0
- ?c must be a number
- ?b must be a number
- (0 - 6 - 2) \* (6 - 0 - 2) \<= 0
- ?f must be a number
- (3 - 6 - 2) \* (6 - 3 - 3) \<= 0
- (3 - 0 - 2) \* (0 - 3 - 3) \<= 0

### check 2 holds(9, 2, 6, 1, 5, 0, 3)

Clause 30, line 108:

?ready = 9, ?a = 2, ?b = 6, ?c = 1, ?d = 5, ?e = 0, ?f = 3

- optimal(9, \[2, 6\], \[1, 5\], \[0, 3\])
- hour(2)
- ?d must be a number
- ?a must be a number
- (5 - 2 - 3) \* (2 - 5 - 4) \<= 0
- ?e must be a number
- (0 - 2 - 3) \* (2 - 0 - 2) \<= 0
- (0 - 5 - 4) \* (5 - 0 - 2) \<= 0
- ?c must be a number
- ?b must be a number
- (1 - 6 - 2) \* (6 - 1 - 2) \<= 0
- ?f must be a number
- (3 - 6 - 2) \* (6 - 3 - 3) \<= 0
- (3 - 1 - 2) \* (1 - 3 - 3) \<= 0

## Derived facts

### question 1(?I)

- question 1(9)

### best(?I)

- best(9)

### schedule(?I, ?J, ?K, ?L)

- schedule(9, \[0, 3\], \[0, 5\], \[3, 5\])
- schedule(9, \[0, 3\], \[0, 5\], \[3, 6\])
- schedule(10, \[0, 3\], \[0, 6\], \[3, 5\])
- schedule(10, \[0, 3\], \[0, 6\], \[3, 6\])
- schedule(10, \[0, 3\], \[0, 6\], \[4, 6\])
- schedule(9, \[0, 3\], \[1, 5\], \[3, 5\])
- schedule(9, \[0, 3\], \[1, 5\], \[3, 6\])
- schedule(10, \[0, 3\], \[1, 6\], \[3, 5\])
- schedule(10, \[0, 3\], \[1, 6\], \[3, 6\])
- schedule(10, \[0, 3\], \[1, 6\], \[4, 6\])
- schedule(9, \[0, 4\], \[0, 5\], \[3, 6\])
- schedule(10, \[0, 4\], \[0, 6\], \[3, 6\])
- schedule(10, \[0, 4\], \[0, 6\], \[4, 6\])
- schedule(9, \[0, 4\], \[1, 5\], \[3, 6\])
- schedule(10, \[0, 4\], \[1, 6\], \[3, 6\])
- schedule(10, \[0, 4\], \[1, 6\], \[4, 6\])
- schedule(9, \[0, 4\], \[2, 5\], \[3, 6\])
- schedule(10, \[0, 4\], \[2, 6\], \[3, 6\])
- schedule(10, \[0, 4\], \[2, 6\], \[4, 6\])
- schedule(10, \[1, 4\], \[0, 6\], \[4, 6\])
- schedule(10, \[1, 4\], \[1, 6\], \[4, 6\])
- schedule(10, \[1, 4\], \[2, 6\], \[4, 6\])
- schedule(9, \[2, 5\], \[0, 5\], \[0, 2\])
- schedule(10, \[2, 5\], \[0, 6\], \[0, 2\])
- schedule(9, \[2, 6\], \[0, 5\], \[0, 2\])
- schedule(9, \[2, 6\], \[0, 5\], \[0, 3\])
- schedule(10, \[2, 6\], \[0, 6\], \[0, 2\])
- schedule(10, \[2, 6\], \[0, 6\], \[0, 3\])
- schedule(9, \[2, 6\], \[1, 5\], \[0, 3\])
- schedule(10, \[2, 6\], \[1, 6\], \[0, 3\])
- schedule(10, \[3, 6\], \[0, 6\], \[0, 2\])
- schedule(10, \[3, 6\], \[0, 6\], \[0, 3\])
- schedule(10, \[3, 6\], \[0, 6\], \[1, 3\])
- schedule(10, \[3, 6\], \[1, 6\], \[0, 3\])
- schedule(10, \[3, 6\], \[1, 6\], \[1, 3\])

### fits(?I, ?J, ?K, ?L, ?M, ?N)

- fits(1, 0, 3, 2, 0, 3)
- fits(1, 0, 3, 2, 0, 4)
- fits(1, 0, 3, 2, 0, 5)
- fits(1, 0, 3, 2, 0, 6)
- fits(1, 0, 3, 2, 1, 3)
- fits(1, 0, 3, 2, 1, 4)
- fits(1, 0, 3, 2, 1, 5)
- fits(1, 0, 3, 2, 1, 6)
- fits(1, 0, 3, 3, 3, 5)
- fits(1, 0, 3, 3, 3, 6)
- fits(1, 0, 3, 3, 4, 6)
- fits(1, 0, 4, 2, 0, 3)
- fits(1, 0, 4, 2, 0, 4)
- fits(1, 0, 4, 2, 0, 5)
- fits(1, 0, 4, 2, 0, 6)
- fits(1, 0, 4, 2, 1, 3)
- fits(1, 0, 4, 2, 1, 4)
- fits(1, 0, 4, 2, 1, 5)
- fits(1, 0, 4, 2, 1, 6)
- fits(1, 0, 4, 2, 2, 4)
- fits(1, 0, 4, 2, 2, 5)
- fits(1, 0, 4, 2, 2, 6)
- fits(1, 0, 4, 3, 3, 6)
- fits(1, 0, 4, 3, 4, 6)
- fits(1, 0, 5, 2, 0, 3)
- fits(1, 0, 5, 2, 0, 4)
- fits(1, 0, 5, 2, 0, 5)
- fits(1, 0, 5, 2, 0, 6)
- fits(1, 0, 5, 2, 1, 3)
- fits(1, 0, 5, 2, 1, 4)
- fits(1, 0, 5, 2, 1, 5)
- fits(1, 0, 5, 2, 1, 6)
- fits(1, 0, 5, 2, 2, 4)
- fits(1, 0, 5, 2, 2, 5)
- fits(1, 0, 5, 2, 2, 6)
- fits(1, 0, 5, 2, 3, 5)
- fits(1, 0, 5, 2, 3, 6)
- fits(1, 0, 6, 2, 0, 3)
- fits(1, 0, 6, 2, 0, 4)
- fits(1, 0, 6, 2, 0, 5)
- fits(1, 0, 6, 2, 0, 6)
- fits(1, 0, 6, 2, 1, 3)
- fits(1, 0, 6, 2, 1, 4)
- fits(1, 0, 6, 2, 1, 5)
- fits(1, 0, 6, 2, 1, 6)
- fits(1, 0, 6, 2, 2, 4)
- fits(1, 0, 6, 2, 2, 5)
- fits(1, 0, 6, 2, 2, 6)
- fits(1, 0, 6, 2, 3, 5)
- fits(1, 0, 6, 2, 3, 6)
- fits(1, 0, 6, 2, 4, 6)
- fits(1, 1, 4, 2, 0, 4)
- fits(1, 1, 4, 2, 0, 5)
- fits(1, 1, 4, 2, 0, 6)
- fits(1, 1, 4, 2, 1, 4)
- fits(1, 1, 4, 2, 1, 5)
- fits(1, 1, 4, 2, 1, 6)
- fits(1, 1, 4, 2, 2, 4)
- fits(1, 1, 4, 2, 2, 5)
- fits(1, 1, 4, 2, 2, 6)
- fits(1, 1, 4, 3, 4, 6)
- fits(1, 1, 5, 2, 0, 4)
- fits(1, 1, 5, 2, 0, 5)
- fits(1, 1, 5, 2, 0, 6)
- fits(1, 1, 5, 2, 1, 4)
- fits(1, 1, 5, 2, 1, 5)
- fits(1, 1, 5, 2, 1, 6)
- fits(1, 1, 5, 2, 2, 4)
- fits(1, 1, 5, 2, 2, 5)
- fits(1, 1, 5, 2, 2, 6)
- fits(1, 1, 5, 2, 3, 5)
- fits(1, 1, 5, 2, 3, 6)
- fits(1, 1, 6, 2, 0, 4)
- fits(1, 1, 6, 2, 0, 5)
- fits(1, 1, 6, 2, 0, 6)
- fits(1, 1, 6, 2, 1, 4)
- fits(1, 1, 6, 2, 1, 5)
- fits(1, 1, 6, 2, 1, 6)
- fits(1, 1, 6, 2, 2, 4)
- fits(1, 1, 6, 2, 2, 5)
- fits(1, 1, 6, 2, 2, 6)
- fits(1, 1, 6, 2, 3, 5)
- fits(1, 1, 6, 2, 3, 6)
- fits(1, 1, 6, 2, 4, 6)
- fits(1, 2, 5, 2, 0, 5)
- fits(1, 2, 5, 2, 0, 6)
- fits(1, 2, 5, 2, 1, 5)
- fits(1, 2, 5, 2, 1, 6)
- fits(1, 2, 5, 2, 2, 5)
- fits(1, 2, 5, 2, 2, 6)
- fits(1, 2, 5, 2, 3, 5)
- fits(1, 2, 5, 2, 3, 6)
- fits(1, 2, 5, 3, 0, 2)
- fits(1, 2, 6, 2, 0, 5)
- fits(1, 2, 6, 2, 0, 6)
- fits(1, 2, 6, 2, 1, 5)
- fits(1, 2, 6, 2, 1, 6)
- fits(1, 2, 6, 2, 2, 5)
- fits(1, 2, 6, 2, 2, 6)
- fits(1, 2, 6, 2, 3, 5)
- fits(1, 2, 6, 2, 3, 6)
- fits(1, 2, 6, 2, 4, 6)
- fits(1, 2, 6, 3, 0, 2)
- fits(1, 2, 6, 3, 0, 3)
- fits(1, 3, 6, 2, 0, 6)
- fits(1, 3, 6, 2, 1, 6)
- fits(1, 3, 6, 2, 2, 6)
- fits(1, 3, 6, 2, 3, 6)
- fits(1, 3, 6, 2, 4, 6)
- fits(1, 3, 6, 3, 0, 2)
- fits(1, 3, 6, 3, 0, 3)
- fits(1, 3, 6, 3, 1, 3)
- fits(2, 0, 2, 3, 0, 2)
- fits(2, 0, 2, 3, 0, 3)
- fits(2, 0, 2, 3, 0, 4)
- fits(2, 0, 2, 3, 0, 5)
- fits(2, 0, 2, 3, 0, 6)
- fits(2, 0, 3, 3, 0, 2)
- fits(2, 0, 3, 3, 0, 3)
- fits(2, 0, 3, 3, 0, 4)
- fits(2, 0, 3, 3, 0, 5)
- fits(2, 0, 3, 3, 0, 6)
- fits(2, 0, 3, 3, 1, 3)
- fits(2, 0, 3, 3, 1, 4)
- fits(2, 0, 3, 3, 1, 5)
- fits(2, 0, 3, 3, 1, 6)
- fits(2, 0, 4, 3, 0, 2)
- fits(2, 0, 4, 3, 0, 3)
- fits(2, 0, 4, 3, 0, 4)
- fits(2, 0, 4, 3, 0, 5)
- fits(2, 0, 4, 3, 0, 6)
- fits(2, 0, 4, 3, 1, 3)
- fits(2, 0, 4, 3, 1, 4)
- fits(2, 0, 4, 3, 1, 5)
- fits(2, 0, 4, 3, 1, 6)
- fits(2, 0, 4, 3, 2, 4)
- fits(2, 0, 4, 3, 2, 5)
- fits(2, 0, 4, 3, 2, 6)
- fits(2, 0, 5, 3, 0, 2)
- fits(2, 0, 5, 3, 0, 3)
- fits(2, 0, 5, 3, 0, 4)
- fits(2, 0, 5, 3, 0, 5)
- fits(2, 0, 5, 3, 0, 6)
- fits(2, 0, 5, 3, 1, 3)
- fits(2, 0, 5, 3, 1, 4)
- fits(2, 0, 5, 3, 1, 5)
- fits(2, 0, 5, 3, 1, 6)
- fits(2, 0, 5, 3, 2, 4)
- fits(2, 0, 5, 3, 2, 5)
- fits(2, 0, 5, 3, 2, 6)
- fits(2, 0, 5, 3, 3, 5)
- fits(2, 0, 5, 3, 3, 6)
- fits(2, 0, 6, 3, 0, 2)
- fits(2, 0, 6, 3, 0, 3)
- fits(2, 0, 6, 3, 0, 4)
- fits(2, 0, 6, 3, 0, 5)
- fits(2, 0, 6, 3, 0, 6)
- fits(2, 0, 6, 3, 1, 3)
- fits(2, 0, 6, 3, 1, 4)
- fits(2, 0, 6, 3, 1, 5)
- fits(2, 0, 6, 3, 1, 6)
- fits(2, 0, 6, 3, 2, 4)
- fits(2, 0, 6, 3, 2, 5)
- fits(2, 0, 6, 3, 2, 6)
- fits(2, 0, 6, 3, 3, 5)
- fits(2, 0, 6, 3, 3, 6)
- fits(2, 0, 6, 3, 4, 6)
- fits(2, 1, 3, 3, 0, 3)
- fits(2, 1, 3, 3, 0, 4)
- fits(2, 1, 3, 3, 0, 5)
- fits(2, 1, 3, 3, 0, 6)
- fits(2, 1, 3, 3, 1, 3)
- fits(2, 1, 3, 3, 1, 4)
- fits(2, 1, 3, 3, 1, 5)
- fits(2, 1, 3, 3, 1, 6)
- fits(2, 1, 4, 3, 0, 3)
- fits(2, 1, 4, 3, 0, 4)
- fits(2, 1, 4, 3, 0, 5)
- fits(2, 1, 4, 3, 0, 6)
- fits(2, 1, 4, 3, 1, 3)
- fits(2, 1, 4, 3, 1, 4)
- fits(2, 1, 4, 3, 1, 5)
- fits(2, 1, 4, 3, 1, 6)
- fits(2, 1, 4, 3, 2, 4)
- fits(2, 1, 4, 3, 2, 5)
- fits(2, 1, 4, 3, 2, 6)
- fits(2, 1, 5, 3, 0, 3)
- fits(2, 1, 5, 3, 0, 4)
- fits(2, 1, 5, 3, 0, 5)
- fits(2, 1, 5, 3, 0, 6)
- fits(2, 1, 5, 3, 1, 3)
- fits(2, 1, 5, 3, 1, 4)
- fits(2, 1, 5, 3, 1, 5)
- fits(2, 1, 5, 3, 1, 6)
- fits(2, 1, 5, 3, 2, 4)
- fits(2, 1, 5, 3, 2, 5)
- fits(2, 1, 5, 3, 2, 6)
- fits(2, 1, 5, 3, 3, 5)
- fits(2, 1, 5, 3, 3, 6)
- fits(2, 1, 6, 3, 0, 3)
- fits(2, 1, 6, 3, 0, 4)
- fits(2, 1, 6, 3, 0, 5)
- fits(2, 1, 6, 3, 0, 6)
- fits(2, 1, 6, 3, 1, 3)
- fits(2, 1, 6, 3, 1, 4)
- fits(2, 1, 6, 3, 1, 5)
- fits(2, 1, 6, 3, 1, 6)
- fits(2, 1, 6, 3, 2, 4)
- fits(2, 1, 6, 3, 2, 5)
- fits(2, 1, 6, 3, 2, 6)
- fits(2, 1, 6, 3, 3, 5)
- fits(2, 1, 6, 3, 3, 6)
- fits(2, 1, 6, 3, 4, 6)
- fits(2, 2, 4, 3, 0, 4)
- fits(2, 2, 4, 3, 0, 5)
- fits(2, 2, 4, 3, 0, 6)
- fits(2, 2, 4, 3, 1, 4)
- fits(2, 2, 4, 3, 1, 5)
- fits(2, 2, 4, 3, 1, 6)
- fits(2, 2, 4, 3, 2, 4)
- fits(2, 2, 4, 3, 2, 5)
- fits(2, 2, 4, 3, 2, 6)
- fits(2, 2, 5, 3, 0, 4)
- fits(2, 2, 5, 3, 0, 5)
- fits(2, 2, 5, 3, 0, 6)
- fits(2, 2, 5, 3, 1, 4)
- fits(2, 2, 5, 3, 1, 5)
- fits(2, 2, 5, 3, 1, 6)
- fits(2, 2, 5, 3, 2, 4)
- fits(2, 2, 5, 3, 2, 5)
- fits(2, 2, 5, 3, 2, 6)
- fits(2, 2, 5, 3, 3, 5)
- fits(2, 2, 5, 3, 3, 6)
- fits(2, 2, 6, 3, 0, 4)
- fits(2, 2, 6, 3, 0, 5)
- fits(2, 2, 6, 3, 0, 6)
- fits(2, 2, 6, 3, 1, 4)
- fits(2, 2, 6, 3, 1, 5)
- fits(2, 2, 6, 3, 1, 6)
- fits(2, 2, 6, 3, 2, 4)
- fits(2, 2, 6, 3, 2, 5)
- fits(2, 2, 6, 3, 2, 6)
- fits(2, 2, 6, 3, 3, 5)
- fits(2, 2, 6, 3, 3, 6)
- fits(2, 2, 6, 3, 4, 6)
- fits(2, 3, 5, 3, 0, 5)
- fits(2, 3, 5, 3, 0, 6)
- fits(2, 3, 5, 3, 1, 5)
- fits(2, 3, 5, 3, 1, 6)
- fits(2, 3, 5, 3, 2, 5)
- fits(2, 3, 5, 3, 2, 6)
- fits(2, 3, 5, 3, 3, 5)
- fits(2, 3, 5, 3, 3, 6)
- fits(2, 3, 6, 3, 0, 5)
- fits(2, 3, 6, 3, 0, 6)
- fits(2, 3, 6, 3, 1, 5)
- fits(2, 3, 6, 3, 1, 6)
- fits(2, 3, 6, 3, 2, 5)
- fits(2, 3, 6, 3, 2, 6)
- fits(2, 3, 6, 3, 3, 5)
- fits(2, 3, 6, 3, 3, 6)
- fits(2, 3, 6, 3, 4, 6)
- fits(2, 4, 6, 3, 0, 6)
- fits(2, 4, 6, 3, 1, 6)
- fits(2, 4, 6, 3, 2, 6)
- fits(2, 4, 6, 3, 3, 6)
- fits(2, 4, 6, 3, 4, 6)

### plan(?I, ?J, ?K, ?L)

- plan(1, 0, 3, 5)
- plan(1, 0, 4, 6)
- plan(1, 0, 5, 7)
- plan(1, 0, 6, 8)
- plan(1, 1, 4, 6)
- plan(1, 1, 5, 7)
- plan(1, 1, 6, 8)
- plan(1, 2, 5, 7)
- plan(1, 2, 6, 8)
- plan(1, 3, 6, 8)
- plan(2, 0, 2, 6)
- plan(2, 0, 3, 7)
- plan(2, 0, 4, 8)
- plan(2, 0, 5, 9)
- plan(2, 0, 6, 10)
- plan(2, 1, 3, 7)
- plan(2, 1, 4, 8)
- plan(2, 1, 5, 9)
- plan(2, 1, 6, 10)
- plan(2, 2, 4, 8)
- plan(2, 2, 5, 9)
- plan(2, 2, 6, 10)
- plan(2, 3, 5, 9)
- plan(2, 3, 6, 10)
- plan(2, 4, 6, 10)
- plan(3, 0, 2, 5)
- plan(3, 0, 3, 6)
- plan(3, 0, 4, 7)
- plan(3, 0, 5, 8)
- plan(3, 0, 6, 9)
- plan(3, 1, 3, 6)
- plan(3, 1, 4, 7)
- plan(3, 1, 5, 8)
- plan(3, 1, 6, 9)
- plan(3, 2, 4, 7)
- plan(3, 2, 5, 8)
- plan(3, 2, 6, 9)
- plan(3, 3, 5, 8)
- plan(3, 3, 6, 9)
- plan(3, 4, 6, 9)

### clash(?I, ?J, ?K, ?L, ?M, ?N)

- clash(1, 0, 3, 3, 0, 2)
- clash(1, 0, 3, 3, 0, 3)
- clash(1, 0, 3, 3, 0, 4)
- clash(1, 0, 3, 3, 0, 5)
- clash(1, 0, 3, 3, 0, 6)
- clash(1, 0, 3, 3, 1, 3)
- clash(1, 0, 3, 3, 1, 4)
- clash(1, 0, 3, 3, 1, 5)
- clash(1, 0, 3, 3, 1, 6)
- clash(1, 0, 3, 3, 2, 4)
- clash(1, 0, 3, 3, 2, 5)
- clash(1, 0, 3, 3, 2, 6)
- clash(1, 0, 3, 2, 0, 2)
- clash(1, 0, 4, 3, 0, 2)
- clash(1, 0, 4, 3, 0, 3)
- clash(1, 0, 4, 3, 0, 4)
- clash(1, 0, 4, 3, 0, 5)
- clash(1, 0, 4, 3, 0, 6)
- clash(1, 0, 4, 3, 1, 3)
- clash(1, 0, 4, 3, 1, 4)
- clash(1, 0, 4, 3, 1, 5)
- clash(1, 0, 4, 3, 1, 6)
- clash(1, 0, 4, 3, 2, 4)
- clash(1, 0, 4, 3, 2, 5)
- clash(1, 0, 4, 3, 2, 6)
- clash(1, 0, 4, 2, 0, 2)
- clash(1, 0, 5, 3, 0, 2)
- clash(1, 0, 5, 3, 0, 3)
- clash(1, 0, 5, 3, 0, 4)
- clash(1, 0, 5, 3, 0, 5)
- clash(1, 0, 5, 3, 0, 6)
- clash(1, 0, 5, 3, 1, 3)
- clash(1, 0, 5, 3, 1, 4)
- clash(1, 0, 5, 3, 1, 5)
- clash(1, 0, 5, 3, 1, 6)
- clash(1, 0, 5, 3, 2, 4)
- clash(1, 0, 5, 3, 2, 5)
- clash(1, 0, 5, 3, 2, 6)
- clash(1, 0, 5, 2, 0, 2)
- clash(1, 0, 6, 3, 0, 2)
- clash(1, 0, 6, 3, 0, 3)
- clash(1, 0, 6, 3, 0, 4)
- clash(1, 0, 6, 3, 0, 5)
- clash(1, 0, 6, 3, 0, 6)
- clash(1, 0, 6, 3, 1, 3)
- clash(1, 0, 6, 3, 1, 4)
- clash(1, 0, 6, 3, 1, 5)
- clash(1, 0, 6, 3, 1, 6)
- clash(1, 0, 6, 3, 2, 4)
- clash(1, 0, 6, 3, 2, 5)
- clash(1, 0, 6, 3, 2, 6)
- clash(1, 0, 6, 2, 0, 2)
- clash(1, 1, 4, 3, 0, 2)
- clash(1, 1, 4, 3, 0, 3)
- clash(1, 1, 4, 3, 0, 4)
- clash(1, 1, 4, 3, 0, 5)
- clash(1, 1, 4, 3, 0, 6)
- clash(1, 1, 4, 3, 1, 3)
- clash(1, 1, 4, 3, 1, 4)
- clash(1, 1, 4, 3, 1, 5)
- clash(1, 1, 4, 3, 1, 6)
- clash(1, 1, 4, 3, 2, 4)
- clash(1, 1, 4, 3, 2, 5)
- clash(1, 1, 4, 3, 2, 6)
- clash(1, 1, 4, 3, 3, 5)
- clash(1, 1, 4, 3, 3, 6)
- clash(1, 1, 4, 2, 0, 2)
- clash(1, 1, 4, 2, 0, 3)
- clash(1, 1, 4, 2, 1, 3)
- clash(1, 1, 5, 3, 0, 2)
- clash(1, 1, 5, 3, 0, 3)
- clash(1, 1, 5, 3, 0, 4)
- clash(1, 1, 5, 3, 0, 5)
- clash(1, 1, 5, 3, 0, 6)
- clash(1, 1, 5, 3, 1, 3)
- clash(1, 1, 5, 3, 1, 4)
- clash(1, 1, 5, 3, 1, 5)
- clash(1, 1, 5, 3, 1, 6)
- clash(1, 1, 5, 3, 2, 4)
- clash(1, 1, 5, 3, 2, 5)
- clash(1, 1, 5, 3, 2, 6)
- clash(1, 1, 5, 3, 3, 5)
- clash(1, 1, 5, 3, 3, 6)
- clash(1, 1, 5, 2, 0, 2)
- clash(1, 1, 5, 2, 0, 3)
- clash(1, 1, 5, 2, 1, 3)
- clash(1, 1, 6, 3, 0, 2)
- clash(1, 1, 6, 3, 0, 3)
- clash(1, 1, 6, 3, 0, 4)
- clash(1, 1, 6, 3, 0, 5)
- clash(1, 1, 6, 3, 0, 6)
- clash(1, 1, 6, 3, 1, 3)
- clash(1, 1, 6, 3, 1, 4)
- clash(1, 1, 6, 3, 1, 5)
- clash(1, 1, 6, 3, 1, 6)
- clash(1, 1, 6, 3, 2, 4)
- clash(1, 1, 6, 3, 2, 5)
- clash(1, 1, 6, 3, 2, 6)
- clash(1, 1, 6, 3, 3, 5)
- clash(1, 1, 6, 3, 3, 6)
- clash(1, 1, 6, 2, 0, 2)
- clash(1, 1, 6, 2, 0, 3)
- clash(1, 1, 6, 2, 1, 3)
- clash(1, 2, 5, 3, 1, 3)
- clash(1, 2, 5, 3, 1, 4)
- clash(1, 2, 5, 3, 1, 5)
- clash(1, 2, 5, 3, 1, 6)
- clash(1, 2, 5, 3, 2, 4)
- clash(1, 2, 5, 3, 2, 5)
- clash(1, 2, 5, 3, 2, 6)
- clash(1, 2, 5, 3, 3, 5)
- clash(1, 2, 5, 3, 3, 6)
- clash(1, 2, 5, 3, 4, 6)
- clash(1, 2, 5, 2, 0, 2)
- clash(1, 2, 5, 2, 0, 3)
- clash(1, 2, 5, 2, 0, 4)
- clash(1, 2, 5, 2, 1, 3)
- clash(1, 2, 5, 2, 1, 4)
- clash(1, 2, 5, 2, 2, 4)
- clash(1, 2, 6, 3, 1, 3)
- clash(1, 2, 6, 3, 1, 4)
- clash(1, 2, 6, 3, 1, 5)
- clash(1, 2, 6, 3, 1, 6)
- clash(1, 2, 6, 3, 2, 4)
- clash(1, 2, 6, 3, 2, 5)
- clash(1, 2, 6, 3, 2, 6)
- clash(1, 2, 6, 3, 3, 5)
- clash(1, 2, 6, 3, 3, 6)
- clash(1, 2, 6, 3, 4, 6)
- clash(1, 2, 6, 2, 0, 2)
- clash(1, 2, 6, 2, 0, 3)
- clash(1, 2, 6, 2, 0, 4)
- clash(1, 2, 6, 2, 1, 3)
- clash(1, 2, 6, 2, 1, 4)
- clash(1, 2, 6, 2, 2, 4)
- clash(1, 3, 6, 3, 2, 4)
- clash(1, 3, 6, 3, 2, 5)
- clash(1, 3, 6, 3, 2, 6)
- clash(1, 3, 6, 3, 3, 5)
- clash(1, 3, 6, 3, 3, 6)
- clash(1, 3, 6, 3, 4, 6)
- clash(1, 3, 6, 2, 0, 2)
- clash(1, 3, 6, 2, 0, 3)
- clash(1, 3, 6, 2, 0, 4)
- clash(1, 3, 6, 2, 0, 5)
- clash(1, 3, 6, 2, 1, 3)
- clash(1, 3, 6, 2, 1, 4)
- clash(1, 3, 6, 2, 1, 5)
- clash(1, 3, 6, 2, 2, 4)
- clash(1, 3, 6, 2, 2, 5)
- clash(1, 3, 6, 2, 3, 5)
- clash(2, 1, 3, 3, 0, 2)
- clash(2, 1, 4, 3, 0, 2)
- clash(2, 1, 5, 3, 0, 2)
- clash(2, 1, 6, 3, 0, 2)
- clash(2, 2, 4, 3, 0, 2)
- clash(2, 2, 4, 3, 0, 3)
- clash(2, 2, 4, 3, 1, 3)
- clash(2, 2, 5, 3, 0, 2)
- clash(2, 2, 5, 3, 0, 3)
- clash(2, 2, 5, 3, 1, 3)
- clash(2, 2, 6, 3, 0, 2)
- clash(2, 2, 6, 3, 0, 3)
- clash(2, 2, 6, 3, 1, 3)
- clash(2, 3, 5, 3, 0, 2)
- clash(2, 3, 5, 3, 0, 3)
- clash(2, 3, 5, 3, 0, 4)
- clash(2, 3, 5, 3, 1, 3)
- clash(2, 3, 5, 3, 1, 4)
- clash(2, 3, 5, 3, 2, 4)
- clash(2, 3, 6, 3, 0, 2)
- clash(2, 3, 6, 3, 0, 3)
- clash(2, 3, 6, 3, 0, 4)
- clash(2, 3, 6, 3, 1, 3)
- clash(2, 3, 6, 3, 1, 4)
- clash(2, 3, 6, 3, 2, 4)
- clash(2, 4, 6, 3, 0, 2)
- clash(2, 4, 6, 3, 0, 3)
- clash(2, 4, 6, 3, 0, 4)
- clash(2, 4, 6, 3, 0, 5)
- clash(2, 4, 6, 3, 1, 3)
- clash(2, 4, 6, 3, 1, 4)
- clash(2, 4, 6, 3, 1, 5)
- clash(2, 4, 6, 3, 2, 4)
- clash(2, 4, 6, 3, 2, 5)
- clash(2, 4, 6, 3, 3, 5)
- clash(1, 0, 3, 2, 2, 4)
- clash(1, 0, 3, 2, 2, 5)
- clash(1, 0, 3, 2, 2, 6)
- clash(1, 0, 3, 2, 3, 5)
- clash(1, 0, 3, 2, 3, 6)
- clash(1, 0, 3, 2, 4, 6)
- clash(1, 0, 4, 2, 3, 5)
- clash(1, 0, 4, 2, 3, 6)
- clash(1, 0, 4, 2, 4, 6)
- clash(1, 0, 4, 3, 3, 5)
- clash(1, 0, 5, 2, 4, 6)
- clash(1, 0, 5, 3, 3, 5)
- clash(1, 0, 5, 3, 3, 6)
- clash(1, 0, 5, 3, 4, 6)
- clash(1, 0, 6, 3, 3, 5)
- clash(1, 0, 6, 3, 3, 6)
- clash(1, 0, 6, 3, 4, 6)
- clash(1, 1, 4, 2, 3, 5)
- clash(1, 1, 4, 2, 3, 6)
- clash(1, 1, 4, 2, 4, 6)
- clash(1, 1, 5, 2, 4, 6)
- clash(1, 1, 5, 3, 4, 6)
- clash(1, 1, 6, 3, 4, 6)
- clash(1, 2, 5, 2, 4, 6)
- clash(1, 2, 5, 3, 0, 3)
- clash(1, 2, 5, 3, 0, 4)
- clash(1, 2, 5, 3, 0, 5)
- clash(1, 2, 5, 3, 0, 6)
- clash(1, 2, 6, 3, 0, 4)
- clash(1, 2, 6, 3, 0, 5)
- clash(1, 2, 6, 3, 0, 6)
- clash(1, 3, 6, 3, 0, 4)
- clash(1, 3, 6, 3, 0, 5)
- clash(1, 3, 6, 3, 0, 6)
- clash(1, 3, 6, 3, 1, 4)
- clash(1, 3, 6, 3, 1, 5)
- clash(1, 3, 6, 3, 1, 6)
- clash(2, 0, 2, 3, 1, 3)
- clash(2, 0, 2, 3, 1, 4)
- clash(2, 0, 2, 3, 1, 5)
- clash(2, 0, 2, 3, 1, 6)
- clash(2, 0, 2, 3, 2, 4)
- clash(2, 0, 2, 3, 2, 5)
- clash(2, 0, 2, 3, 2, 6)
- clash(2, 0, 2, 3, 3, 5)
- clash(2, 0, 2, 3, 3, 6)
- clash(2, 0, 2, 3, 4, 6)
- clash(2, 0, 3, 3, 2, 4)
- clash(2, 0, 3, 3, 2, 5)
- clash(2, 0, 3, 3, 2, 6)
- clash(2, 0, 3, 3, 3, 5)
- clash(2, 0, 3, 3, 3, 6)
- clash(2, 0, 3, 3, 4, 6)
- clash(2, 0, 4, 3, 3, 5)
- clash(2, 0, 4, 3, 3, 6)
- clash(2, 0, 4, 3, 4, 6)
- clash(2, 0, 5, 3, 4, 6)
- clash(2, 1, 3, 3, 2, 4)
- clash(2, 1, 3, 3, 2, 5)
- clash(2, 1, 3, 3, 2, 6)
- clash(2, 1, 3, 3, 3, 5)
- clash(2, 1, 3, 3, 3, 6)
- clash(2, 1, 3, 3, 4, 6)
- clash(2, 1, 4, 3, 3, 5)
- clash(2, 1, 4, 3, 3, 6)
- clash(2, 1, 4, 3, 4, 6)
- clash(2, 1, 5, 3, 4, 6)
- clash(2, 2, 4, 3, 3, 5)
- clash(2, 2, 4, 3, 3, 6)
- clash(2, 2, 4, 3, 4, 6)
- clash(2, 2, 5, 3, 4, 6)
- clash(2, 3, 5, 3, 4, 6)

### busy(?I, ?J, ?K, ?L, ?M, ?N)

- busy(1, 0, 3, mill, 0, 3)
- busy(1, 0, 4, mill, 0, 3)
- busy(1, 0, 5, mill, 0, 3)
- busy(1, 0, 6, mill, 0, 3)
- busy(1, 1, 4, mill, 1, 4)
- busy(1, 1, 5, mill, 1, 4)
- busy(1, 1, 6, mill, 1, 4)
- busy(1, 2, 5, mill, 2, 5)
- busy(1, 2, 6, mill, 2, 5)
- busy(1, 3, 6, mill, 3, 6)
- busy(2, 0, 2, lathe, 0, 2)
- busy(2, 0, 3, lathe, 0, 2)
- busy(2, 0, 4, lathe, 0, 2)
- busy(2, 0, 5, lathe, 0, 2)
- busy(2, 0, 6, lathe, 0, 2)
- busy(2, 1, 3, lathe, 1, 3)
- busy(2, 1, 4, lathe, 1, 3)
- busy(2, 1, 5, lathe, 1, 3)
- busy(2, 1, 6, lathe, 1, 3)
- busy(2, 2, 4, lathe, 2, 4)
- busy(2, 2, 5, lathe, 2, 4)
- busy(2, 2, 6, lathe, 2, 4)
- busy(2, 3, 5, lathe, 3, 5)
- busy(2, 3, 6, lathe, 3, 5)
- busy(2, 4, 6, lathe, 4, 6)
- busy(3, 0, 2, mill, 0, 2)
- busy(3, 0, 3, mill, 0, 2)
- busy(3, 0, 4, mill, 0, 2)
- busy(3, 0, 5, mill, 0, 2)
- busy(3, 0, 6, mill, 0, 2)
- busy(3, 1, 3, mill, 1, 3)
- busy(3, 1, 4, mill, 1, 3)
- busy(3, 1, 5, mill, 1, 3)
- busy(3, 1, 6, mill, 1, 3)
- busy(3, 2, 4, mill, 2, 4)
- busy(3, 2, 5, mill, 2, 4)
- busy(3, 2, 6, mill, 2, 4)
- busy(3, 3, 5, mill, 3, 5)
- busy(3, 3, 6, mill, 3, 5)
- busy(3, 4, 6, mill, 4, 6)
- busy(1, 0, 3, lathe, 3, 5)
- busy(1, 0, 4, lathe, 4, 6)
- busy(1, 0, 5, lathe, 5, 7)
- busy(1, 0, 6, lathe, 6, 8)
- busy(1, 1, 4, lathe, 4, 6)
- busy(1, 1, 5, lathe, 5, 7)
- busy(1, 1, 6, lathe, 6, 8)
- busy(1, 2, 5, lathe, 5, 7)
- busy(1, 2, 6, lathe, 6, 8)
- busy(1, 3, 6, lathe, 6, 8)
- busy(2, 0, 2, mill, 2, 6)
- busy(2, 0, 3, mill, 3, 7)
- busy(2, 0, 4, mill, 4, 8)
- busy(2, 0, 5, mill, 5, 9)
- busy(2, 0, 6, mill, 6, 10)
- busy(2, 1, 3, mill, 3, 7)
- busy(2, 1, 4, mill, 4, 8)
- busy(2, 1, 5, mill, 5, 9)
- busy(2, 1, 6, mill, 6, 10)
- busy(2, 2, 4, mill, 4, 8)
- busy(2, 2, 5, mill, 5, 9)
- busy(2, 2, 6, mill, 6, 10)
- busy(2, 3, 5, mill, 5, 9)
- busy(2, 3, 6, mill, 6, 10)
- busy(2, 4, 6, mill, 6, 10)
- busy(3, 0, 2, lathe, 2, 5)
- busy(3, 0, 3, lathe, 3, 6)
- busy(3, 0, 4, lathe, 4, 7)
- busy(3, 0, 5, lathe, 5, 8)
- busy(3, 0, 6, lathe, 6, 9)
- busy(3, 1, 3, lathe, 3, 6)
- busy(3, 1, 4, lathe, 4, 7)
- busy(3, 1, 5, lathe, 5, 8)
- busy(3, 1, 6, lathe, 6, 9)
- busy(3, 2, 4, lathe, 4, 7)
- busy(3, 2, 5, lathe, 5, 8)
- busy(3, 2, 6, lathe, 6, 9)
- busy(3, 3, 5, lathe, 5, 8)
- busy(3, 3, 6, lathe, 6, 9)
- busy(3, 4, 6, lathe, 6, 9)

### question 2(?I, ?J, ?K, ?L)

- question 2(9, \[0, 3\], \[0, 5\], \[3, 5\])
- question 2(9, \[0, 3\], \[0, 5\], \[3, 6\])
- question 2(9, \[0, 3\], \[1, 5\], \[3, 5\])
- question 2(9, \[0, 3\], \[1, 5\], \[3, 6\])
- question 2(9, \[0, 4\], \[0, 5\], \[3, 6\])
- question 2(9, \[0, 4\], \[1, 5\], \[3, 6\])
- question 2(9, \[0, 4\], \[2, 5\], \[3, 6\])
- question 2(9, \[2, 5\], \[0, 5\], \[0, 2\])
- question 2(9, \[2, 6\], \[0, 5\], \[0, 2\])
- question 2(9, \[2, 6\], \[0, 5\], \[0, 3\])
- question 2(9, \[2, 6\], \[1, 5\], \[0, 3\])

### optimal(?I, ?J, ?K, ?L)

- optimal(9, \[0, 3\], \[0, 5\], \[3, 5\])
- optimal(9, \[0, 3\], \[0, 5\], \[3, 6\])
- optimal(9, \[0, 3\], \[1, 5\], \[3, 5\])
- optimal(9, \[0, 3\], \[1, 5\], \[3, 6\])
- optimal(9, \[0, 4\], \[0, 5\], \[3, 6\])
- optimal(9, \[0, 4\], \[1, 5\], \[3, 6\])
- optimal(9, \[0, 4\], \[2, 5\], \[3, 6\])
- optimal(9, \[2, 5\], \[0, 5\], \[0, 2\])
- optimal(9, \[2, 6\], \[0, 5\], \[0, 2\])
- optimal(9, \[2, 6\], \[0, 5\], \[0, 3\])
- optimal(9, \[2, 6\], \[1, 5\], \[0, 3\])

### question 3(?I)

- question 3(35)

### plans(?I)

- plans(35)

### check 1 holds(?I)

- check 1 holds(9)

### check 1 fails(?I)

No answers.

### check 2 holds(?I, ?J, ?K, ?L, ?M, ?N, ?O)

- check 2 holds(9, 0, 3, 0, 5, 3, 5)
- check 2 holds(9, 0, 3, 0, 5, 3, 6)
- check 2 holds(9, 0, 3, 1, 5, 3, 5)
- check 2 holds(9, 0, 3, 1, 5, 3, 6)
- check 2 holds(9, 0, 4, 0, 5, 3, 6)
- check 2 holds(9, 0, 4, 1, 5, 3, 6)
- check 2 holds(9, 0, 4, 2, 5, 3, 6)
- check 2 holds(9, 2, 5, 0, 5, 0, 2)
- check 2 holds(9, 2, 6, 0, 5, 0, 2)
- check 2 holds(9, 2, 6, 0, 5, 0, 3)
- check 2 holds(9, 2, 6, 1, 5, 0, 3)

### check 2 fails(?I, ?J, ?K, ?L, ?M, ?N, ?O)

No answers.

## Calls

### question 1(?A)

- question 1(9)

### best(?B)

- best(9)

### schedule(?C, ?D, ?E, ?F)

- schedule(9, \[0, 3\], \[0, 5\], \[3, 5\])
- schedule(9, \[0, 3\], \[0, 5\], \[3, 6\])
- schedule(10, \[0, 3\], \[0, 6\], \[3, 5\])
- schedule(10, \[0, 3\], \[0, 6\], \[3, 6\])
- schedule(10, \[0, 3\], \[0, 6\], \[4, 6\])
- schedule(9, \[0, 3\], \[1, 5\], \[3, 5\])
- schedule(9, \[0, 3\], \[1, 5\], \[3, 6\])
- schedule(10, \[0, 3\], \[1, 6\], \[3, 5\])
- schedule(10, \[0, 3\], \[1, 6\], \[3, 6\])
- schedule(10, \[0, 3\], \[1, 6\], \[4, 6\])
- schedule(9, \[0, 4\], \[0, 5\], \[3, 6\])
- schedule(10, \[0, 4\], \[0, 6\], \[3, 6\])
- schedule(10, \[0, 4\], \[0, 6\], \[4, 6\])
- schedule(9, \[0, 4\], \[1, 5\], \[3, 6\])
- schedule(10, \[0, 4\], \[1, 6\], \[3, 6\])
- schedule(10, \[0, 4\], \[1, 6\], \[4, 6\])
- schedule(9, \[0, 4\], \[2, 5\], \[3, 6\])
- schedule(10, \[0, 4\], \[2, 6\], \[3, 6\])
- schedule(10, \[0, 4\], \[2, 6\], \[4, 6\])
- schedule(10, \[1, 4\], \[0, 6\], \[4, 6\])
- schedule(10, \[1, 4\], \[1, 6\], \[4, 6\])
- schedule(10, \[1, 4\], \[2, 6\], \[4, 6\])
- schedule(9, \[2, 5\], \[0, 5\], \[0, 2\])
- schedule(10, \[2, 5\], \[0, 6\], \[0, 2\])
- schedule(9, \[2, 6\], \[0, 5\], \[0, 2\])
- schedule(9, \[2, 6\], \[0, 5\], \[0, 3\])
- schedule(10, \[2, 6\], \[0, 6\], \[0, 2\])
- schedule(10, \[2, 6\], \[0, 6\], \[0, 3\])
- schedule(9, \[2, 6\], \[1, 5\], \[0, 3\])
- schedule(10, \[2, 6\], \[1, 6\], \[0, 3\])
- schedule(10, \[3, 6\], \[0, 6\], \[0, 2\])
- schedule(10, \[3, 6\], \[0, 6\], \[0, 3\])
- schedule(10, \[3, 6\], \[0, 6\], \[1, 3\])
- schedule(10, \[3, 6\], \[1, 6\], \[0, 3\])
- schedule(10, \[3, 6\], \[1, 6\], \[1, 3\])

### md:ordered(9)

Yes.

### md:number(9)

Yes.

### md:ordered(10)

Yes.

### md:number(10)

Yes.

### md:min(\[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10\], ?G)

- md:min(\[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10\], 9)

### md:furthest(min, \[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10\], 9, ?H)

- md:furthest(min, \[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10\], 9, 9)

### md:run(min, \[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10\], ?I, ?J)

- md:run(min, \[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10\], \[10, 10\], 9)

### md:shortest(9, 0, ?K)

- md:shortest(9, 0, 9)

### md:further(min, 9, 9, ?L)

- md:further(min, 9, 9, 9)

### md:apply(min, \[9, 9\], ?M)

- md:apply(min, \[9, 9\], 9)

### md:calculate(min, \[9, 9\], ?N)

- md:calculate(min, \[9, 9\], 9)

### md:order(9, 9, ?O)

- md:order(9, 9, "=")

### md:srl\_compare(9, 9, ?P)

- md:srl\_compare(9, 9, "=")

### md:furthest(min, \[10, 10\], 9, ?Q)

- md:furthest(min, \[10, 10\], 9, 9)

### md:run(min, \[10, 10\], ?R, ?S)

No answers.

### md:further(min, 10, 9, ?T)

- md:further(min, 10, 9, 9)

### md:apply(min, \[10, 9\], ?U)

- md:apply(min, \[10, 9\], 9)

### md:calculate(min, \[10, 9\], ?V)

- md:calculate(min, \[10, 9\], 9)

### md:order(10, 9, ?W)

- md:order(10, 9, "\>")

### md:srl\_compare(10, 9, ?X)

- md:srl\_compare(10, 9, "\>")

### md:furthest(min, \[10\], 9, ?Y)

- md:furthest(min, \[10\], 9, 9)

### md:run(min, \[10\], ?Z, ?A1)

No answers.

### md:furthest(min, "\[\]", 9, ?B1)

- md:furthest(min, "\[\]", 9, 9)

### fits(1, ?C1, ?D1, 2, ?E1, ?F1)

- fits(1, 0, 3, 2, 0, 3)
- fits(1, 0, 3, 2, 0, 4)
- fits(1, 0, 3, 2, 0, 5)
- fits(1, 0, 3, 2, 0, 6)
- fits(1, 0, 3, 2, 1, 3)
- fits(1, 0, 3, 2, 1, 4)
- fits(1, 0, 3, 2, 1, 5)
- fits(1, 0, 3, 2, 1, 6)
- fits(1, 0, 4, 2, 0, 3)
- fits(1, 0, 4, 2, 0, 4)
- fits(1, 0, 4, 2, 0, 5)
- fits(1, 0, 4, 2, 0, 6)
- fits(1, 0, 4, 2, 1, 3)
- fits(1, 0, 4, 2, 1, 4)
- fits(1, 0, 4, 2, 1, 5)
- fits(1, 0, 4, 2, 1, 6)
- fits(1, 0, 4, 2, 2, 4)
- fits(1, 0, 4, 2, 2, 5)
- fits(1, 0, 4, 2, 2, 6)
- fits(1, 0, 5, 2, 0, 3)
- fits(1, 0, 5, 2, 0, 4)
- fits(1, 0, 5, 2, 0, 5)
- fits(1, 0, 5, 2, 0, 6)
- fits(1, 0, 5, 2, 1, 3)
- fits(1, 0, 5, 2, 1, 4)
- fits(1, 0, 5, 2, 1, 5)
- fits(1, 0, 5, 2, 1, 6)
- fits(1, 0, 5, 2, 2, 4)
- fits(1, 0, 5, 2, 2, 5)
- fits(1, 0, 5, 2, 2, 6)
- fits(1, 0, 5, 2, 3, 5)
- fits(1, 0, 5, 2, 3, 6)
- fits(1, 0, 6, 2, 0, 3)
- fits(1, 0, 6, 2, 0, 4)
- fits(1, 0, 6, 2, 0, 5)
- fits(1, 0, 6, 2, 0, 6)
- fits(1, 0, 6, 2, 1, 3)
- fits(1, 0, 6, 2, 1, 4)
- fits(1, 0, 6, 2, 1, 5)
- fits(1, 0, 6, 2, 1, 6)
- fits(1, 0, 6, 2, 2, 4)
- fits(1, 0, 6, 2, 2, 5)
- fits(1, 0, 6, 2, 2, 6)
- fits(1, 0, 6, 2, 3, 5)
- fits(1, 0, 6, 2, 3, 6)
- fits(1, 0, 6, 2, 4, 6)
- fits(1, 1, 4, 2, 0, 4)
- fits(1, 1, 4, 2, 0, 5)
- fits(1, 1, 4, 2, 0, 6)
- fits(1, 1, 4, 2, 1, 4)
- fits(1, 1, 4, 2, 1, 5)
- fits(1, 1, 4, 2, 1, 6)
- fits(1, 1, 4, 2, 2, 4)
- fits(1, 1, 4, 2, 2, 5)
- fits(1, 1, 4, 2, 2, 6)
- fits(1, 1, 5, 2, 0, 4)
- fits(1, 1, 5, 2, 0, 5)
- fits(1, 1, 5, 2, 0, 6)
- fits(1, 1, 5, 2, 1, 4)
- fits(1, 1, 5, 2, 1, 5)
- fits(1, 1, 5, 2, 1, 6)
- fits(1, 1, 5, 2, 2, 4)
- fits(1, 1, 5, 2, 2, 5)
- fits(1, 1, 5, 2, 2, 6)
- fits(1, 1, 5, 2, 3, 5)
- fits(1, 1, 5, 2, 3, 6)
- fits(1, 1, 6, 2, 0, 4)
- fits(1, 1, 6, 2, 0, 5)
- fits(1, 1, 6, 2, 0, 6)
- fits(1, 1, 6, 2, 1, 4)
- fits(1, 1, 6, 2, 1, 5)
- fits(1, 1, 6, 2, 1, 6)
- fits(1, 1, 6, 2, 2, 4)
- fits(1, 1, 6, 2, 2, 5)
- fits(1, 1, 6, 2, 2, 6)
- fits(1, 1, 6, 2, 3, 5)
- fits(1, 1, 6, 2, 3, 6)
- fits(1, 1, 6, 2, 4, 6)
- fits(1, 2, 5, 2, 0, 5)
- fits(1, 2, 5, 2, 0, 6)
- fits(1, 2, 5, 2, 1, 5)
- fits(1, 2, 5, 2, 1, 6)
- fits(1, 2, 5, 2, 2, 5)
- fits(1, 2, 5, 2, 2, 6)
- fits(1, 2, 5, 2, 3, 5)
- fits(1, 2, 5, 2, 3, 6)
- fits(1, 2, 6, 2, 0, 5)
- fits(1, 2, 6, 2, 0, 6)
- fits(1, 2, 6, 2, 1, 5)
- fits(1, 2, 6, 2, 1, 6)
- fits(1, 2, 6, 2, 2, 5)
- fits(1, 2, 6, 2, 2, 6)
- fits(1, 2, 6, 2, 3, 5)
- fits(1, 2, 6, 2, 3, 6)
- fits(1, 2, 6, 2, 4, 6)
- fits(1, 3, 6, 2, 0, 6)
- fits(1, 3, 6, 2, 1, 6)
- fits(1, 3, 6, 2, 2, 6)
- fits(1, 3, 6, 2, 3, 6)
- fits(1, 3, 6, 2, 4, 6)

### fits(1, 0, 3, 3, ?G1, ?H1)

- fits(1, 0, 3, 3, 3, 5)
- fits(1, 0, 3, 3, 3, 6)
- fits(1, 0, 3, 3, 4, 6)

### fits(2, 0, 3, 3, 3, 5)

No.

### fits(2, 0, 3, 3, 3, 6)

No.

### fits(2, 0, 3, 3, 4, 6)

No.

### fits(2, 0, 4, 3, 3, 5)

No.

### fits(2, 0, 4, 3, 3, 6)

No.

### fits(2, 0, 4, 3, 4, 6)

No.

### fits(2, 0, 5, 3, 3, 5)

Yes.

### plan(1, 0, 3, ?I1)

- plan(1, 0, 3, 5)

### plan(2, 0, 5, ?J1)

- plan(2, 0, 5, 9)

### plan(3, 3, 5, ?K1)

- plan(3, 3, 5, 8)

### md:number(5)

Yes.

### md:number(8)

Yes.

### md:is(?L1, `max(5, max(9, 8))`)

- md:is(9, `max(5, max(9, 8))`)

### md:eval(`max(5, max(9, 8))`, ?M1)

- md:eval(`max(5, max(9, 8))`, 9)

### md:eval\_args(\[5, `max(9, 8)`\], ?N1)

- md:eval\_args(\[5, `max(9, 8)`\], \[5, 9\])

### md:eval(`max(9, 8)`, ?O1)

- md:eval(`max(9, 8)`, 9)

### md:eval\_args(\[9, 8\], ?P1)

- md:eval\_args(\[9, 8\], \[9, 8\])

### md:apply(max, \[9, 8\], ?Q1)

- md:apply(max, \[9, 8\], 9)

### md:calculate(max, \[9, 8\], ?R1)

- md:calculate(max, \[9, 8\], 9)

### md:order(9, 8, ?S1)

- md:order(9, 8, "\>")

### md:srl\_compare(9, 8, ?T1)

- md:srl\_compare(9, 8, "\>")

### md:apply(max, \[5, 9\], ?U1)

- md:apply(max, \[5, 9\], 9)

### md:calculate(max, \[5, 9\], ?V1)

- md:calculate(max, \[5, 9\], 9)

### md:order(5, 9, ?W1)

- md:order(5, 9, "\<")

### md:srl\_compare(5, 9, ?X1)

- md:srl\_compare(5, 9, "\<")

### fits(2, 0, 5, 3, 3, 6)

Yes.

### plan(3, 3, 6, ?K1)

- plan(3, 3, 6, 9)

### md:is(?L1, `max(5, max(9, 9))`)

- md:is(9, `max(5, max(9, 9))`)

### md:eval(`max(5, max(9, 9))`, ?Y1)

- md:eval(`max(5, max(9, 9))`, 9)

### md:eval\_args(\[5, `max(9, 9)`\], ?Z1)

- md:eval\_args(\[5, `max(9, 9)`\], \[5, 9\])

### md:eval(`max(9, 9)`, ?A2)

- md:eval(`max(9, 9)`, 9)

### md:eval\_args(\[9, 9\], ?B2)

- md:eval\_args(\[9, 9\], \[9, 9\])

### md:apply(max, \[9, 9\], ?C2)

- md:apply(max, \[9, 9\], 9)

### md:calculate(max, \[9, 9\], ?D2)

- md:calculate(max, \[9, 9\], 9)

### fits(2, 0, 5, 3, 4, 6)

No.

### fits(2, 0, 6, 3, 3, 5)

Yes.

### plan(2, 0, 6, ?J1)

- plan(2, 0, 6, 10)

### md:is(?L1, `max(5, max(10, 8))`)

- md:is(10, `max(5, max(10, 8))`)

### md:eval(`max(5, max(10, 8))`, ?E2)

- md:eval(`max(5, max(10, 8))`, 10)

### md:eval\_args(\[5, `max(10, 8)`\], ?F2)

- md:eval\_args(\[5, `max(10, 8)`\], \[5, 10\])

### md:eval(`max(10, 8)`, ?G2)

- md:eval(`max(10, 8)`, 10)

### md:eval\_args(\[10, 8\], ?H2)

- md:eval\_args(\[10, 8\], \[10, 8\])

### md:apply(max, \[10, 8\], ?I2)

- md:apply(max, \[10, 8\], 10)

### md:calculate(max, \[10, 8\], ?J2)

- md:calculate(max, \[10, 8\], 10)

### md:order(10, 8, ?K2)

- md:order(10, 8, "\>")

### md:srl\_compare(10, 8, ?L2)

- md:srl\_compare(10, 8, "\>")

### md:apply(max, \[5, 10\], ?M2)

- md:apply(max, \[5, 10\], 10)

### md:calculate(max, \[5, 10\], ?N2)

- md:calculate(max, \[5, 10\], 10)

### md:order(5, 10, ?O2)

- md:order(5, 10, "\<")

### md:srl\_compare(5, 10, ?P2)

- md:srl\_compare(5, 10, "\<")

### fits(2, 0, 6, 3, 3, 6)

Yes.

### md:is(?L1, `max(5, max(10, 9))`)

- md:is(10, `max(5, max(10, 9))`)

### md:eval(`max(5, max(10, 9))`, ?Q2)

- md:eval(`max(5, max(10, 9))`, 10)

### md:eval\_args(\[5, `max(10, 9)`\], ?R2)

- md:eval\_args(\[5, `max(10, 9)`\], \[5, 10\])

### md:eval(`max(10, 9)`, ?S2)

- md:eval(`max(10, 9)`, 10)

### md:eval\_args(\[10, 9\], ?T2)

- md:eval\_args(\[10, 9\], \[10, 9\])

### md:apply(max, \[10, 9\], ?U2)

- md:apply(max, \[10, 9\], 10)

### md:calculate(max, \[10, 9\], ?V2)

- md:calculate(max, \[10, 9\], 10)

### fits(2, 0, 6, 3, 4, 6)

Yes.

### plan(3, 4, 6, ?K1)

- plan(3, 4, 6, 9)

### fits(2, 1, 3, 3, 3, 5)

No.

### fits(2, 1, 3, 3, 3, 6)

No.

### fits(2, 1, 3, 3, 4, 6)

No.

### fits(2, 1, 4, 3, 3, 5)

No.

### fits(2, 1, 4, 3, 3, 6)

No.

### fits(2, 1, 4, 3, 4, 6)

No.

### fits(2, 1, 5, 3, 3, 5)

Yes.

### plan(2, 1, 5, ?J1)

- plan(2, 1, 5, 9)

### fits(2, 1, 5, 3, 3, 6)

Yes.

### fits(2, 1, 5, 3, 4, 6)

No.

### fits(2, 1, 6, 3, 3, 5)

Yes.

### plan(2, 1, 6, ?J1)

- plan(2, 1, 6, 10)

### fits(2, 1, 6, 3, 3, 6)

Yes.

### fits(2, 1, 6, 3, 4, 6)

Yes.

### fits(1, 0, 4, 3, ?G1, ?H1)

- fits(1, 0, 4, 3, 3, 6)
- fits(1, 0, 4, 3, 4, 6)

### plan(1, 0, 4, ?I1)

- plan(1, 0, 4, 6)

### md:number(6)

Yes.

### md:is(?L1, `max(6, max(9, 9))`)

- md:is(9, `max(6, max(9, 9))`)

### md:eval(`max(6, max(9, 9))`, ?W2)

- md:eval(`max(6, max(9, 9))`, 9)

### md:eval\_args(\[6, `max(9, 9)`\], ?X2)

- md:eval\_args(\[6, `max(9, 9)`\], \[6, 9\])

### md:apply(max, \[6, 9\], ?Y2)

- md:apply(max, \[6, 9\], 9)

### md:calculate(max, \[6, 9\], ?Z2)

- md:calculate(max, \[6, 9\], 9)

### md:order(6, 9, ?A3)

- md:order(6, 9, "\<")

### md:srl\_compare(6, 9, ?B3)

- md:srl\_compare(6, 9, "\<")

### md:is(?L1, `max(6, max(10, 9))`)

- md:is(10, `max(6, max(10, 9))`)

### md:eval(`max(6, max(10, 9))`, ?C3)

- md:eval(`max(6, max(10, 9))`, 10)

### md:eval\_args(\[6, `max(10, 9)`\], ?D3)

- md:eval\_args(\[6, `max(10, 9)`\], \[6, 10\])

### md:apply(max, \[6, 10\], ?E3)

- md:apply(max, \[6, 10\], 10)

### md:calculate(max, \[6, 10\], ?F3)

- md:calculate(max, \[6, 10\], 10)

### md:order(6, 10, ?G3)

- md:order(6, 10, "\<")

### md:srl\_compare(6, 10, ?H3)

- md:srl\_compare(6, 10, "\<")

### fits(2, 2, 4, 3, 3, 6)

No.

### fits(2, 2, 4, 3, 4, 6)

No.

### fits(2, 2, 5, 3, 3, 6)

Yes.

### plan(2, 2, 5, ?J1)

- plan(2, 2, 5, 9)

### fits(2, 2, 5, 3, 4, 6)

No.

### fits(2, 2, 6, 3, 3, 6)

Yes.

### plan(2, 2, 6, ?J1)

- plan(2, 2, 6, 10)

### fits(2, 2, 6, 3, 4, 6)

Yes.

### fits(1, 0, 5, 3, ?G1, ?H1)

No answers.

### fits(1, 0, 6, 3, ?G1, ?H1)

No answers.

### fits(1, 1, 4, 3, ?G1, ?H1)

- fits(1, 1, 4, 3, 4, 6)

### plan(1, 1, 4, ?I1)

- plan(1, 1, 4, 6)

### fits(1, 1, 5, 3, ?G1, ?H1)

No answers.

### fits(1, 1, 6, 3, ?G1, ?H1)

No answers.

### fits(1, 2, 5, 3, ?G1, ?H1)

- fits(1, 2, 5, 3, 0, 2)

### fits(2, 0, 5, 3, 0, 2)

Yes.

### plan(1, 2, 5, ?I1)

- plan(1, 2, 5, 7)

### plan(3, 0, 2, ?K1)

- plan(3, 0, 2, 5)

### md:number(7)

Yes.

### md:is(?L1, `max(7, max(9, 5))`)

- md:is(9, `max(7, max(9, 5))`)

### md:eval(`max(7, max(9, 5))`, ?I3)

- md:eval(`max(7, max(9, 5))`, 9)

### md:eval\_args(\[7, `max(9, 5)`\], ?J3)

- md:eval\_args(\[7, `max(9, 5)`\], \[7, 9\])

### md:eval(`max(9, 5)`, ?K3)

- md:eval(`max(9, 5)`, 9)

### md:eval\_args(\[9, 5\], ?L3)

- md:eval\_args(\[9, 5\], \[9, 5\])

### md:apply(max, \[9, 5\], ?M3)

- md:apply(max, \[9, 5\], 9)

### md:calculate(max, \[9, 5\], ?N3)

- md:calculate(max, \[9, 5\], 9)

### md:order(9, 5, ?O3)

- md:order(9, 5, "\>")

### md:srl\_compare(9, 5, ?P3)

- md:srl\_compare(9, 5, "\>")

### md:apply(max, \[7, 9\], ?Q3)

- md:apply(max, \[7, 9\], 9)

### md:calculate(max, \[7, 9\], ?R3)

- md:calculate(max, \[7, 9\], 9)

### md:order(7, 9, ?S3)

- md:order(7, 9, "\<")

### md:srl\_compare(7, 9, ?T3)

- md:srl\_compare(7, 9, "\<")

### fits(2, 0, 6, 3, 0, 2)

Yes.

### md:is(?L1, `max(7, max(10, 5))`)

- md:is(10, `max(7, max(10, 5))`)

### md:eval(`max(7, max(10, 5))`, ?U3)

- md:eval(`max(7, max(10, 5))`, 10)

### md:eval\_args(\[7, `max(10, 5)`\], ?V3)

- md:eval\_args(\[7, `max(10, 5)`\], \[7, 10\])

### md:eval(`max(10, 5)`, ?W3)

- md:eval(`max(10, 5)`, 10)

### md:eval\_args(\[10, 5\], ?X3)

- md:eval\_args(\[10, 5\], \[10, 5\])

### md:apply(max, \[10, 5\], ?Y3)

- md:apply(max, \[10, 5\], 10)

### md:calculate(max, \[10, 5\], ?Z3)

- md:calculate(max, \[10, 5\], 10)

### md:order(10, 5, ?A4)

- md:order(10, 5, "\>")

### md:srl\_compare(10, 5, ?B4)

- md:srl\_compare(10, 5, "\>")

### md:apply(max, \[7, 10\], ?C4)

- md:apply(max, \[7, 10\], 10)

### md:calculate(max, \[7, 10\], ?D4)

- md:calculate(max, \[7, 10\], 10)

### md:order(7, 10, ?E4)

- md:order(7, 10, "\<")

### md:srl\_compare(7, 10, ?F4)

- md:srl\_compare(7, 10, "\<")

### fits(2, 1, 5, 3, 0, 2)

No.

### fits(2, 1, 6, 3, 0, 2)

No.

### fits(2, 2, 5, 3, 0, 2)

No.

### fits(2, 2, 6, 3, 0, 2)

No.

### fits(2, 3, 5, 3, 0, 2)

No.

### fits(2, 3, 6, 3, 0, 2)

No.

### fits(1, 2, 6, 3, ?G1, ?H1)

- fits(1, 2, 6, 3, 0, 2)
- fits(1, 2, 6, 3, 0, 3)

### plan(1, 2, 6, ?I1)

- plan(1, 2, 6, 8)

### md:is(?L1, `max(8, max(9, 5))`)

- md:is(9, `max(8, max(9, 5))`)

### md:eval(`max(8, max(9, 5))`, ?G4)

- md:eval(`max(8, max(9, 5))`, 9)

### md:eval\_args(\[8, `max(9, 5)`\], ?H4)

- md:eval\_args(\[8, `max(9, 5)`\], \[8, 9\])

### md:apply(max, \[8, 9\], ?I4)

- md:apply(max, \[8, 9\], 9)

### md:calculate(max, \[8, 9\], ?J4)

- md:calculate(max, \[8, 9\], 9)

### md:order(8, 9, ?K4)

- md:order(8, 9, "\<")

### md:srl\_compare(8, 9, ?L4)

- md:srl\_compare(8, 9, "\<")

### fits(2, 0, 5, 3, 0, 3)

Yes.

### plan(3, 0, 3, ?K1)

- plan(3, 0, 3, 6)

### md:is(?L1, `max(8, max(9, 6))`)

- md:is(9, `max(8, max(9, 6))`)

### md:eval(`max(8, max(9, 6))`, ?M4)

- md:eval(`max(8, max(9, 6))`, 9)

### md:eval\_args(\[8, `max(9, 6)`\], ?N4)

- md:eval\_args(\[8, `max(9, 6)`\], \[8, 9\])

### md:eval(`max(9, 6)`, ?O4)

- md:eval(`max(9, 6)`, 9)

### md:eval\_args(\[9, 6\], ?P4)

- md:eval\_args(\[9, 6\], \[9, 6\])

### md:apply(max, \[9, 6\], ?Q4)

- md:apply(max, \[9, 6\], 9)

### md:calculate(max, \[9, 6\], ?R4)

- md:calculate(max, \[9, 6\], 9)

### md:order(9, 6, ?S4)

- md:order(9, 6, "\>")

### md:srl\_compare(9, 6, ?T4)

- md:srl\_compare(9, 6, "\>")

### md:is(?L1, `max(8, max(10, 5))`)

- md:is(10, `max(8, max(10, 5))`)

### md:eval(`max(8, max(10, 5))`, ?U4)

- md:eval(`max(8, max(10, 5))`, 10)

### md:eval\_args(\[8, `max(10, 5)`\], ?V4)

- md:eval\_args(\[8, `max(10, 5)`\], \[8, 10\])

### md:apply(max, \[8, 10\], ?W4)

- md:apply(max, \[8, 10\], 10)

### md:calculate(max, \[8, 10\], ?X4)

- md:calculate(max, \[8, 10\], 10)

### md:order(8, 10, ?Y4)

- md:order(8, 10, "\<")

### md:srl\_compare(8, 10, ?Z4)

- md:srl\_compare(8, 10, "\<")

### fits(2, 0, 6, 3, 0, 3)

Yes.

### md:is(?L1, `max(8, max(10, 6))`)

- md:is(10, `max(8, max(10, 6))`)

### md:eval(`max(8, max(10, 6))`, ?A5)

- md:eval(`max(8, max(10, 6))`, 10)

### md:eval\_args(\[8, `max(10, 6)`\], ?B5)

- md:eval\_args(\[8, `max(10, 6)`\], \[8, 10\])

### md:eval(`max(10, 6)`, ?C5)

- md:eval(`max(10, 6)`, 10)

### md:eval\_args(\[10, 6\], ?D5)

- md:eval\_args(\[10, 6\], \[10, 6\])

### md:apply(max, \[10, 6\], ?E5)

- md:apply(max, \[10, 6\], 10)

### md:calculate(max, \[10, 6\], ?F5)

- md:calculate(max, \[10, 6\], 10)

### md:order(10, 6, ?G5)

- md:order(10, 6, "\>")

### md:srl\_compare(10, 6, ?H5)

- md:srl\_compare(10, 6, "\>")

### fits(2, 1, 5, 3, 0, 3)

Yes.

### fits(2, 1, 6, 3, 0, 3)

Yes.

### fits(2, 2, 5, 3, 0, 3)

No.

### fits(2, 2, 6, 3, 0, 3)

No.

### fits(2, 3, 5, 3, 0, 3)

No.

### fits(2, 3, 6, 3, 0, 3)

No.

### fits(2, 4, 6, 3, 0, 2)

No.

### fits(2, 4, 6, 3, 0, 3)

No.

### fits(1, 3, 6, 3, ?G1, ?H1)

- fits(1, 3, 6, 3, 0, 2)
- fits(1, 3, 6, 3, 0, 3)
- fits(1, 3, 6, 3, 1, 3)

### plan(1, 3, 6, ?I1)

- plan(1, 3, 6, 8)

### fits(2, 0, 6, 3, 1, 3)

Yes.

### plan(3, 1, 3, ?K1)

- plan(3, 1, 3, 6)

### fits(2, 1, 6, 3, 1, 3)

Yes.

### fits(2, 2, 6, 3, 1, 3)

No.

### fits(2, 3, 6, 3, 1, 3)

No.

### fits(2, 4, 6, 3, 1, 3)

No.

### plan(?I5, ?J5, ?K5, ?L5)

- plan(1, 0, 3, 5)
- plan(1, 0, 4, 6)
- plan(1, 0, 5, 7)
- plan(1, 0, 6, 8)
- plan(1, 1, 4, 6)
- plan(1, 1, 5, 7)
- plan(1, 1, 6, 8)
- plan(1, 2, 5, 7)
- plan(1, 2, 6, 8)
- plan(1, 3, 6, 8)
- plan(2, 0, 2, 6)
- plan(2, 0, 3, 7)
- plan(2, 0, 4, 8)
- plan(2, 0, 5, 9)
- plan(2, 0, 6, 10)
- plan(2, 1, 3, 7)
- plan(2, 1, 4, 8)
- plan(2, 1, 5, 9)
- plan(2, 1, 6, 10)
- plan(2, 2, 4, 8)
- plan(2, 2, 5, 9)
- plan(2, 2, 6, 10)
- plan(2, 3, 5, 9)
- plan(2, 3, 6, 10)
- plan(2, 4, 6, 10)
- plan(3, 0, 2, 5)
- plan(3, 0, 3, 6)
- plan(3, 0, 4, 7)
- plan(3, 0, 5, 8)
- plan(3, 0, 6, 9)
- plan(3, 1, 3, 6)
- plan(3, 1, 4, 7)
- plan(3, 1, 5, 8)
- plan(3, 1, 6, 9)
- plan(3, 2, 4, 7)
- plan(3, 2, 5, 8)
- plan(3, 2, 6, 9)
- plan(3, 3, 5, 8)
- plan(3, 3, 6, 9)
- plan(3, 4, 6, 9)

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:compare(lt, 1, 1)

No.

### md:order(1, 1, ?M5)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?N5)

- md:srl\_compare(1, 1, "=")

### md:ordered(2)

Yes.

### md:number(2)

Yes.

### md:compare(lt, 1, 2)

Yes.

### md:order(1, 2, ?O5)

- md:order(1, 2, "\<")

### md:srl\_compare(1, 2, ?P5)

- md:srl\_compare(1, 2, "\<")

### clash(1, 0, 3, 2, 0, 2)

Yes.

### clash(1, 0, 3, 2, 0, 3)

No.

### clash(1, 0, 3, 2, 0, 4)

No.

### clash(1, 0, 3, 2, 0, 5)

No.

### clash(1, 0, 3, 2, 0, 6)

No.

### clash(1, 0, 3, 2, 1, 3)

No.

### clash(1, 0, 3, 2, 1, 4)

No.

### clash(1, 0, 3, 2, 1, 5)

No.

### clash(1, 0, 3, 2, 1, 6)

No.

### clash(1, 0, 3, 2, 2, 4)

Yes.

### clash(1, 0, 3, 2, 2, 5)

Yes.

### clash(1, 0, 3, 2, 2, 6)

Yes.

### clash(1, 0, 3, 2, 3, 5)

Yes.

### clash(1, 0, 3, 2, 3, 6)

Yes.

### clash(1, 0, 3, 2, 4, 6)

Yes.

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:compare(lt, 1, 3)

Yes.

### md:order(1, 3, ?Q5)

- md:order(1, 3, "\<")

### md:srl\_compare(1, 3, ?R5)

- md:srl\_compare(1, 3, "\<")

### clash(1, 0, 3, 3, 0, 2)

Yes.

### clash(1, 0, 3, 3, 0, 3)

Yes.

### clash(1, 0, 3, 3, 0, 4)

Yes.

### clash(1, 0, 3, 3, 0, 5)

Yes.

### clash(1, 0, 3, 3, 0, 6)

Yes.

### clash(1, 0, 3, 3, 1, 3)

Yes.

### clash(1, 0, 3, 3, 1, 4)

Yes.

### clash(1, 0, 3, 3, 1, 5)

Yes.

### clash(1, 0, 3, 3, 1, 6)

Yes.

### clash(1, 0, 3, 3, 2, 4)

Yes.

### clash(1, 0, 3, 3, 2, 5)

Yes.

### clash(1, 0, 3, 3, 2, 6)

Yes.

### clash(1, 0, 3, 3, 3, 5)

No.

### clash(1, 0, 3, 3, 3, 6)

No.

### clash(1, 0, 3, 3, 4, 6)

No.

### clash(1, 0, 4, 2, 0, 2)

Yes.

### clash(1, 0, 4, 2, 0, 3)

No.

### clash(1, 0, 4, 2, 0, 4)

No.

### clash(1, 0, 4, 2, 0, 5)

No.

### clash(1, 0, 4, 2, 0, 6)

No.

### clash(1, 0, 4, 2, 1, 3)

No.

### clash(1, 0, 4, 2, 1, 4)

No.

### clash(1, 0, 4, 2, 1, 5)

No.

### clash(1, 0, 4, 2, 1, 6)

No.

### clash(1, 0, 4, 2, 2, 4)

No.

### clash(1, 0, 4, 2, 2, 5)

No.

### clash(1, 0, 4, 2, 2, 6)

No.

### clash(1, 0, 4, 2, 3, 5)

Yes.

### clash(1, 0, 4, 2, 3, 6)

Yes.

### clash(1, 0, 4, 2, 4, 6)

Yes.

### clash(1, 0, 4, 3, 0, 2)

Yes.

### clash(1, 0, 4, 3, 0, 3)

Yes.

### clash(1, 0, 4, 3, 0, 4)

Yes.

### clash(1, 0, 4, 3, 0, 5)

Yes.

### clash(1, 0, 4, 3, 0, 6)

Yes.

### clash(1, 0, 4, 3, 1, 3)

Yes.

### clash(1, 0, 4, 3, 1, 4)

Yes.

### clash(1, 0, 4, 3, 1, 5)

Yes.

### clash(1, 0, 4, 3, 1, 6)

Yes.

### clash(1, 0, 4, 3, 2, 4)

Yes.

### clash(1, 0, 4, 3, 2, 5)

Yes.

### clash(1, 0, 4, 3, 2, 6)

Yes.

### clash(1, 0, 4, 3, 3, 5)

Yes.

### clash(1, 0, 4, 3, 3, 6)

No.

### clash(1, 0, 4, 3, 4, 6)

No.

### clash(1, 0, 5, 2, 0, 2)

Yes.

### clash(1, 0, 5, 2, 0, 3)

No.

### clash(1, 0, 5, 2, 0, 4)

No.

### clash(1, 0, 5, 2, 0, 5)

No.

### clash(1, 0, 5, 2, 0, 6)

No.

### clash(1, 0, 5, 2, 1, 3)

No.

### clash(1, 0, 5, 2, 1, 4)

No.

### clash(1, 0, 5, 2, 1, 5)

No.

### clash(1, 0, 5, 2, 1, 6)

No.

### clash(1, 0, 5, 2, 2, 4)

No.

### clash(1, 0, 5, 2, 2, 5)

No.

### clash(1, 0, 5, 2, 2, 6)

No.

### clash(1, 0, 5, 2, 3, 5)

No.

### clash(1, 0, 5, 2, 3, 6)

No.

### clash(1, 0, 5, 2, 4, 6)

Yes.

### clash(1, 0, 5, 3, 0, 2)

Yes.

### clash(1, 0, 5, 3, 0, 3)

Yes.

### clash(1, 0, 5, 3, 0, 4)

Yes.

### clash(1, 0, 5, 3, 0, 5)

Yes.

### clash(1, 0, 5, 3, 0, 6)

Yes.

### clash(1, 0, 5, 3, 1, 3)

Yes.

### clash(1, 0, 5, 3, 1, 4)

Yes.

### clash(1, 0, 5, 3, 1, 5)

Yes.

### clash(1, 0, 5, 3, 1, 6)

Yes.

### clash(1, 0, 5, 3, 2, 4)

Yes.

### clash(1, 0, 5, 3, 2, 5)

Yes.

### clash(1, 0, 5, 3, 2, 6)

Yes.

### clash(1, 0, 5, 3, 3, 5)

Yes.

### clash(1, 0, 5, 3, 3, 6)

Yes.

### clash(1, 0, 5, 3, 4, 6)

Yes.

### clash(1, 0, 6, 2, 0, 2)

Yes.

### clash(1, 0, 6, 2, 0, 3)

No.

### clash(1, 0, 6, 2, 0, 4)

No.

### clash(1, 0, 6, 2, 0, 5)

No.

### clash(1, 0, 6, 2, 0, 6)

No.

### clash(1, 0, 6, 2, 1, 3)

No.

### clash(1, 0, 6, 2, 1, 4)

No.

### clash(1, 0, 6, 2, 1, 5)

No.

### clash(1, 0, 6, 2, 1, 6)

No.

### clash(1, 0, 6, 2, 2, 4)

No.

### clash(1, 0, 6, 2, 2, 5)

No.

### clash(1, 0, 6, 2, 2, 6)

No.

### clash(1, 0, 6, 2, 3, 5)

No.

### clash(1, 0, 6, 2, 3, 6)

No.

### clash(1, 0, 6, 2, 4, 6)

No.

### clash(1, 0, 6, 3, 0, 2)

Yes.

### clash(1, 0, 6, 3, 0, 3)

Yes.

### clash(1, 0, 6, 3, 0, 4)

Yes.

### clash(1, 0, 6, 3, 0, 5)

Yes.

### clash(1, 0, 6, 3, 0, 6)

Yes.

### clash(1, 0, 6, 3, 1, 3)

Yes.

### clash(1, 0, 6, 3, 1, 4)

Yes.

### clash(1, 0, 6, 3, 1, 5)

Yes.

### clash(1, 0, 6, 3, 1, 6)

Yes.

### clash(1, 0, 6, 3, 2, 4)

Yes.

### clash(1, 0, 6, 3, 2, 5)

Yes.

### clash(1, 0, 6, 3, 2, 6)

Yes.

### clash(1, 0, 6, 3, 3, 5)

Yes.

### clash(1, 0, 6, 3, 3, 6)

Yes.

### clash(1, 0, 6, 3, 4, 6)

Yes.

### clash(1, 1, 4, 2, 0, 2)

Yes.

### clash(1, 1, 4, 2, 0, 3)

Yes.

### clash(1, 1, 4, 2, 0, 4)

No.

### clash(1, 1, 4, 2, 0, 5)

No.

### clash(1, 1, 4, 2, 0, 6)

No.

### clash(1, 1, 4, 2, 1, 3)

Yes.

### clash(1, 1, 4, 2, 1, 4)

No.

### clash(1, 1, 4, 2, 1, 5)

No.

### clash(1, 1, 4, 2, 1, 6)

No.

### clash(1, 1, 4, 2, 2, 4)

No.

### clash(1, 1, 4, 2, 2, 5)

No.

### clash(1, 1, 4, 2, 2, 6)

No.

### clash(1, 1, 4, 2, 3, 5)

Yes.

### clash(1, 1, 4, 2, 3, 6)

Yes.

### clash(1, 1, 4, 2, 4, 6)

Yes.

### clash(1, 1, 4, 3, 0, 2)

Yes.

### clash(1, 1, 4, 3, 0, 3)

Yes.

### clash(1, 1, 4, 3, 0, 4)

Yes.

### clash(1, 1, 4, 3, 0, 5)

Yes.

### clash(1, 1, 4, 3, 0, 6)

Yes.

### clash(1, 1, 4, 3, 1, 3)

Yes.

### clash(1, 1, 4, 3, 1, 4)

Yes.

### clash(1, 1, 4, 3, 1, 5)

Yes.

### clash(1, 1, 4, 3, 1, 6)

Yes.

### clash(1, 1, 4, 3, 2, 4)

Yes.

### clash(1, 1, 4, 3, 2, 5)

Yes.

### clash(1, 1, 4, 3, 2, 6)

Yes.

### clash(1, 1, 4, 3, 3, 5)

Yes.

### clash(1, 1, 4, 3, 3, 6)

Yes.

### clash(1, 1, 4, 3, 4, 6)

No.

### clash(1, 1, 5, 2, 0, 2)

Yes.

### clash(1, 1, 5, 2, 0, 3)

Yes.

### clash(1, 1, 5, 2, 0, 4)

No.

### clash(1, 1, 5, 2, 0, 5)

No.

### clash(1, 1, 5, 2, 0, 6)

No.

### clash(1, 1, 5, 2, 1, 3)

Yes.

### clash(1, 1, 5, 2, 1, 4)

No.

### clash(1, 1, 5, 2, 1, 5)

No.

### clash(1, 1, 5, 2, 1, 6)

No.

### clash(1, 1, 5, 2, 2, 4)

No.

### clash(1, 1, 5, 2, 2, 5)

No.

### clash(1, 1, 5, 2, 2, 6)

No.

### clash(1, 1, 5, 2, 3, 5)

No.

### clash(1, 1, 5, 2, 3, 6)

No.

### clash(1, 1, 5, 2, 4, 6)

Yes.

### clash(1, 1, 5, 3, 0, 2)

Yes.

### clash(1, 1, 5, 3, 0, 3)

Yes.

### clash(1, 1, 5, 3, 0, 4)

Yes.

### clash(1, 1, 5, 3, 0, 5)

Yes.

### clash(1, 1, 5, 3, 0, 6)

Yes.

### clash(1, 1, 5, 3, 1, 3)

Yes.

### clash(1, 1, 5, 3, 1, 4)

Yes.

### clash(1, 1, 5, 3, 1, 5)

Yes.

### clash(1, 1, 5, 3, 1, 6)

Yes.

### clash(1, 1, 5, 3, 2, 4)

Yes.

### clash(1, 1, 5, 3, 2, 5)

Yes.

### clash(1, 1, 5, 3, 2, 6)

Yes.

### clash(1, 1, 5, 3, 3, 5)

Yes.

### clash(1, 1, 5, 3, 3, 6)

Yes.

### clash(1, 1, 5, 3, 4, 6)

Yes.

### clash(1, 1, 6, 2, 0, 2)

Yes.

### clash(1, 1, 6, 2, 0, 3)

Yes.

### clash(1, 1, 6, 2, 0, 4)

No.

### clash(1, 1, 6, 2, 0, 5)

No.

### clash(1, 1, 6, 2, 0, 6)

No.

### clash(1, 1, 6, 2, 1, 3)

Yes.

### clash(1, 1, 6, 2, 1, 4)

No.

### clash(1, 1, 6, 2, 1, 5)

No.

### clash(1, 1, 6, 2, 1, 6)

No.

### clash(1, 1, 6, 2, 2, 4)

No.

### clash(1, 1, 6, 2, 2, 5)

No.

### clash(1, 1, 6, 2, 2, 6)

No.

### clash(1, 1, 6, 2, 3, 5)

No.

### clash(1, 1, 6, 2, 3, 6)

No.

### clash(1, 1, 6, 2, 4, 6)

No.

### clash(1, 1, 6, 3, 0, 2)

Yes.

### clash(1, 1, 6, 3, 0, 3)

Yes.

### clash(1, 1, 6, 3, 0, 4)

Yes.

### clash(1, 1, 6, 3, 0, 5)

Yes.

### clash(1, 1, 6, 3, 0, 6)

Yes.

### clash(1, 1, 6, 3, 1, 3)

Yes.

### clash(1, 1, 6, 3, 1, 4)

Yes.

### clash(1, 1, 6, 3, 1, 5)

Yes.

### clash(1, 1, 6, 3, 1, 6)

Yes.

### clash(1, 1, 6, 3, 2, 4)

Yes.

### clash(1, 1, 6, 3, 2, 5)

Yes.

### clash(1, 1, 6, 3, 2, 6)

Yes.

### clash(1, 1, 6, 3, 3, 5)

Yes.

### clash(1, 1, 6, 3, 3, 6)

Yes.

### clash(1, 1, 6, 3, 4, 6)

Yes.

### clash(1, 2, 5, 2, 0, 2)

Yes.

### clash(1, 2, 5, 2, 0, 3)

Yes.

### clash(1, 2, 5, 2, 0, 4)

Yes.

### clash(1, 2, 5, 2, 0, 5)

No.

### clash(1, 2, 5, 2, 0, 6)

No.

### clash(1, 2, 5, 2, 1, 3)

Yes.

### clash(1, 2, 5, 2, 1, 4)

Yes.

### clash(1, 2, 5, 2, 1, 5)

No.

### clash(1, 2, 5, 2, 1, 6)

No.

### clash(1, 2, 5, 2, 2, 4)

Yes.

### clash(1, 2, 5, 2, 2, 5)

No.

### clash(1, 2, 5, 2, 2, 6)

No.

### clash(1, 2, 5, 2, 3, 5)

No.

### clash(1, 2, 5, 2, 3, 6)

No.

### clash(1, 2, 5, 2, 4, 6)

Yes.

### clash(1, 2, 5, 3, 0, 2)

No.

### clash(1, 2, 5, 3, 0, 3)

Yes.

### clash(1, 2, 5, 3, 0, 4)

Yes.

### clash(1, 2, 5, 3, 0, 5)

Yes.

### clash(1, 2, 5, 3, 0, 6)

Yes.

### clash(1, 2, 5, 3, 1, 3)

Yes.

### clash(1, 2, 5, 3, 1, 4)

Yes.

### clash(1, 2, 5, 3, 1, 5)

Yes.

### clash(1, 2, 5, 3, 1, 6)

Yes.

### clash(1, 2, 5, 3, 2, 4)

Yes.

### clash(1, 2, 5, 3, 2, 5)

Yes.

### clash(1, 2, 5, 3, 2, 6)

Yes.

### clash(1, 2, 5, 3, 3, 5)

Yes.

### clash(1, 2, 5, 3, 3, 6)

Yes.

### clash(1, 2, 5, 3, 4, 6)

Yes.

### clash(1, 2, 6, 2, 0, 2)

Yes.

### clash(1, 2, 6, 2, 0, 3)

Yes.

### clash(1, 2, 6, 2, 0, 4)

Yes.

### clash(1, 2, 6, 2, 0, 5)

No.

### clash(1, 2, 6, 2, 0, 6)

No.

### clash(1, 2, 6, 2, 1, 3)

Yes.

### clash(1, 2, 6, 2, 1, 4)

Yes.

### clash(1, 2, 6, 2, 1, 5)

No.

### clash(1, 2, 6, 2, 1, 6)

No.

### clash(1, 2, 6, 2, 2, 4)

Yes.

### clash(1, 2, 6, 2, 2, 5)

No.

### clash(1, 2, 6, 2, 2, 6)

No.

### clash(1, 2, 6, 2, 3, 5)

No.

### clash(1, 2, 6, 2, 3, 6)

No.

### clash(1, 2, 6, 2, 4, 6)

No.

### clash(1, 2, 6, 3, 0, 2)

No.

### clash(1, 2, 6, 3, 0, 3)

No.

### clash(1, 2, 6, 3, 0, 4)

Yes.

### clash(1, 2, 6, 3, 0, 5)

Yes.

### clash(1, 2, 6, 3, 0, 6)

Yes.

### clash(1, 2, 6, 3, 1, 3)

Yes.

### clash(1, 2, 6, 3, 1, 4)

Yes.

### clash(1, 2, 6, 3, 1, 5)

Yes.

### clash(1, 2, 6, 3, 1, 6)

Yes.

### clash(1, 2, 6, 3, 2, 4)

Yes.

### clash(1, 2, 6, 3, 2, 5)

Yes.

### clash(1, 2, 6, 3, 2, 6)

Yes.

### clash(1, 2, 6, 3, 3, 5)

Yes.

### clash(1, 2, 6, 3, 3, 6)

Yes.

### clash(1, 2, 6, 3, 4, 6)

Yes.

### clash(1, 3, 6, 2, 0, 2)

Yes.

### clash(1, 3, 6, 2, 0, 3)

Yes.

### clash(1, 3, 6, 2, 0, 4)

Yes.

### clash(1, 3, 6, 2, 0, 5)

Yes.

### clash(1, 3, 6, 2, 0, 6)

No.

### clash(1, 3, 6, 2, 1, 3)

Yes.

### clash(1, 3, 6, 2, 1, 4)

Yes.

### clash(1, 3, 6, 2, 1, 5)

Yes.

### clash(1, 3, 6, 2, 1, 6)

No.

### clash(1, 3, 6, 2, 2, 4)

Yes.

### clash(1, 3, 6, 2, 2, 5)

Yes.

### clash(1, 3, 6, 2, 2, 6)

No.

### clash(1, 3, 6, 2, 3, 5)

Yes.

### clash(1, 3, 6, 2, 3, 6)

No.

### clash(1, 3, 6, 2, 4, 6)

No.

### clash(1, 3, 6, 3, 0, 2)

No.

### clash(1, 3, 6, 3, 0, 3)

No.

### clash(1, 3, 6, 3, 0, 4)

Yes.

### clash(1, 3, 6, 3, 0, 5)

Yes.

### clash(1, 3, 6, 3, 0, 6)

Yes.

### clash(1, 3, 6, 3, 1, 3)

No.

### clash(1, 3, 6, 3, 1, 4)

Yes.

### clash(1, 3, 6, 3, 1, 5)

Yes.

### clash(1, 3, 6, 3, 1, 6)

Yes.

### clash(1, 3, 6, 3, 2, 4)

Yes.

### clash(1, 3, 6, 3, 2, 5)

Yes.

### clash(1, 3, 6, 3, 2, 6)

Yes.

### clash(1, 3, 6, 3, 3, 5)

Yes.

### clash(1, 3, 6, 3, 3, 6)

Yes.

### clash(1, 3, 6, 3, 4, 6)

Yes.

### md:compare(lt, 2, 1)

No.

### md:order(2, 1, ?S5)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?T5)

- md:srl\_compare(2, 1, "\>")

### md:compare(lt, 2, 2)

No.

### md:order(2, 2, ?U5)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?V5)

- md:srl\_compare(2, 2, "=")

### md:compare(lt, 2, 3)

Yes.

### md:order(2, 3, ?W5)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?X5)

- md:srl\_compare(2, 3, "\<")

### clash(2, 0, 2, 3, 0, 2)

No.

### clash(2, 0, 2, 3, 0, 3)

No.

### clash(2, 0, 2, 3, 0, 4)

No.

### clash(2, 0, 2, 3, 0, 5)

No.

### clash(2, 0, 2, 3, 0, 6)

No.

### clash(2, 0, 2, 3, 1, 3)

Yes.

### clash(2, 0, 2, 3, 1, 4)

Yes.

### clash(2, 0, 2, 3, 1, 5)

Yes.

### clash(2, 0, 2, 3, 1, 6)

Yes.

### clash(2, 0, 2, 3, 2, 4)

Yes.

### clash(2, 0, 2, 3, 2, 5)

Yes.

### clash(2, 0, 2, 3, 2, 6)

Yes.

### clash(2, 0, 2, 3, 3, 5)

Yes.

### clash(2, 0, 2, 3, 3, 6)

Yes.

### clash(2, 0, 2, 3, 4, 6)

Yes.

### clash(2, 0, 3, 3, 0, 2)

No.

### clash(2, 0, 3, 3, 0, 3)

No.

### clash(2, 0, 3, 3, 0, 4)

No.

### clash(2, 0, 3, 3, 0, 5)

No.

### clash(2, 0, 3, 3, 0, 6)

No.

### clash(2, 0, 3, 3, 1, 3)

No.

### clash(2, 0, 3, 3, 1, 4)

No.

### clash(2, 0, 3, 3, 1, 5)

No.

### clash(2, 0, 3, 3, 1, 6)

No.

### clash(2, 0, 3, 3, 2, 4)

Yes.

### clash(2, 0, 3, 3, 2, 5)

Yes.

### clash(2, 0, 3, 3, 2, 6)

Yes.

### clash(2, 0, 3, 3, 3, 5)

Yes.

### clash(2, 0, 3, 3, 3, 6)

Yes.

### clash(2, 0, 3, 3, 4, 6)

Yes.

### clash(2, 0, 4, 3, 0, 2)

No.

### clash(2, 0, 4, 3, 0, 3)

No.

### clash(2, 0, 4, 3, 0, 4)

No.

### clash(2, 0, 4, 3, 0, 5)

No.

### clash(2, 0, 4, 3, 0, 6)

No.

### clash(2, 0, 4, 3, 1, 3)

No.

### clash(2, 0, 4, 3, 1, 4)

No.

### clash(2, 0, 4, 3, 1, 5)

No.

### clash(2, 0, 4, 3, 1, 6)

No.

### clash(2, 0, 4, 3, 2, 4)

No.

### clash(2, 0, 4, 3, 2, 5)

No.

### clash(2, 0, 4, 3, 2, 6)

No.

### clash(2, 0, 4, 3, 3, 5)

Yes.

### clash(2, 0, 4, 3, 3, 6)

Yes.

### clash(2, 0, 4, 3, 4, 6)

Yes.

### clash(2, 0, 5, 3, 0, 2)

No.

### clash(2, 0, 5, 3, 0, 3)

No.

### clash(2, 0, 5, 3, 0, 4)

No.

### clash(2, 0, 5, 3, 0, 5)

No.

### clash(2, 0, 5, 3, 0, 6)

No.

### clash(2, 0, 5, 3, 1, 3)

No.

### clash(2, 0, 5, 3, 1, 4)

No.

### clash(2, 0, 5, 3, 1, 5)

No.

### clash(2, 0, 5, 3, 1, 6)

No.

### clash(2, 0, 5, 3, 2, 4)

No.

### clash(2, 0, 5, 3, 2, 5)

No.

### clash(2, 0, 5, 3, 2, 6)

No.

### clash(2, 0, 5, 3, 3, 5)

No.

### clash(2, 0, 5, 3, 3, 6)

No.

### clash(2, 0, 5, 3, 4, 6)

Yes.

### clash(2, 0, 6, 3, 0, 2)

No.

### clash(2, 0, 6, 3, 0, 3)

No.

### clash(2, 0, 6, 3, 0, 4)

No.

### clash(2, 0, 6, 3, 0, 5)

No.

### clash(2, 0, 6, 3, 0, 6)

No.

### clash(2, 0, 6, 3, 1, 3)

No.

### clash(2, 0, 6, 3, 1, 4)

No.

### clash(2, 0, 6, 3, 1, 5)

No.

### clash(2, 0, 6, 3, 1, 6)

No.

### clash(2, 0, 6, 3, 2, 4)

No.

### clash(2, 0, 6, 3, 2, 5)

No.

### clash(2, 0, 6, 3, 2, 6)

No.

### clash(2, 0, 6, 3, 3, 5)

No.

### clash(2, 0, 6, 3, 3, 6)

No.

### clash(2, 0, 6, 3, 4, 6)

No.

### clash(2, 1, 3, 3, 0, 2)

Yes.

### clash(2, 1, 3, 3, 0, 3)

No.

### clash(2, 1, 3, 3, 0, 4)

No.

### clash(2, 1, 3, 3, 0, 5)

No.

### clash(2, 1, 3, 3, 0, 6)

No.

### clash(2, 1, 3, 3, 1, 3)

No.

### clash(2, 1, 3, 3, 1, 4)

No.

### clash(2, 1, 3, 3, 1, 5)

No.

### clash(2, 1, 3, 3, 1, 6)

No.

### clash(2, 1, 3, 3, 2, 4)

Yes.

### clash(2, 1, 3, 3, 2, 5)

Yes.

### clash(2, 1, 3, 3, 2, 6)

Yes.

### clash(2, 1, 3, 3, 3, 5)

Yes.

### clash(2, 1, 3, 3, 3, 6)

Yes.

### clash(2, 1, 3, 3, 4, 6)

Yes.

### clash(2, 1, 4, 3, 0, 2)

Yes.

### clash(2, 1, 4, 3, 0, 3)

No.

### clash(2, 1, 4, 3, 0, 4)

No.

### clash(2, 1, 4, 3, 0, 5)

No.

### clash(2, 1, 4, 3, 0, 6)

No.

### clash(2, 1, 4, 3, 1, 3)

No.

### clash(2, 1, 4, 3, 1, 4)

No.

### clash(2, 1, 4, 3, 1, 5)

No.

### clash(2, 1, 4, 3, 1, 6)

No.

### clash(2, 1, 4, 3, 2, 4)

No.

### clash(2, 1, 4, 3, 2, 5)

No.

### clash(2, 1, 4, 3, 2, 6)

No.

### clash(2, 1, 4, 3, 3, 5)

Yes.

### clash(2, 1, 4, 3, 3, 6)

Yes.

### clash(2, 1, 4, 3, 4, 6)

Yes.

### clash(2, 1, 5, 3, 0, 2)

Yes.

### clash(2, 1, 5, 3, 0, 3)

No.

### clash(2, 1, 5, 3, 0, 4)

No.

### clash(2, 1, 5, 3, 0, 5)

No.

### clash(2, 1, 5, 3, 0, 6)

No.

### clash(2, 1, 5, 3, 1, 3)

No.

### clash(2, 1, 5, 3, 1, 4)

No.

### clash(2, 1, 5, 3, 1, 5)

No.

### clash(2, 1, 5, 3, 1, 6)

No.

### clash(2, 1, 5, 3, 2, 4)

No.

### clash(2, 1, 5, 3, 2, 5)

No.

### clash(2, 1, 5, 3, 2, 6)

No.

### clash(2, 1, 5, 3, 3, 5)

No.

### clash(2, 1, 5, 3, 3, 6)

No.

### clash(2, 1, 5, 3, 4, 6)

Yes.

### clash(2, 1, 6, 3, 0, 2)

Yes.

### clash(2, 1, 6, 3, 0, 3)

No.

### clash(2, 1, 6, 3, 0, 4)

No.

### clash(2, 1, 6, 3, 0, 5)

No.

### clash(2, 1, 6, 3, 0, 6)

No.

### clash(2, 1, 6, 3, 1, 3)

No.

### clash(2, 1, 6, 3, 1, 4)

No.

### clash(2, 1, 6, 3, 1, 5)

No.

### clash(2, 1, 6, 3, 1, 6)

No.

### clash(2, 1, 6, 3, 2, 4)

No.

### clash(2, 1, 6, 3, 2, 5)

No.

### clash(2, 1, 6, 3, 2, 6)

No.

### clash(2, 1, 6, 3, 3, 5)

No.

### clash(2, 1, 6, 3, 3, 6)

No.

### clash(2, 1, 6, 3, 4, 6)

No.

### clash(2, 2, 4, 3, 0, 2)

Yes.

### clash(2, 2, 4, 3, 0, 3)

Yes.

### clash(2, 2, 4, 3, 0, 4)

No.

### clash(2, 2, 4, 3, 0, 5)

No.

### clash(2, 2, 4, 3, 0, 6)

No.

### clash(2, 2, 4, 3, 1, 3)

Yes.

### clash(2, 2, 4, 3, 1, 4)

No.

### clash(2, 2, 4, 3, 1, 5)

No.

### clash(2, 2, 4, 3, 1, 6)

No.

### clash(2, 2, 4, 3, 2, 4)

No.

### clash(2, 2, 4, 3, 2, 5)

No.

### clash(2, 2, 4, 3, 2, 6)

No.

### clash(2, 2, 4, 3, 3, 5)

Yes.

### clash(2, 2, 4, 3, 3, 6)

Yes.

### clash(2, 2, 4, 3, 4, 6)

Yes.

### clash(2, 2, 5, 3, 0, 2)

Yes.

### clash(2, 2, 5, 3, 0, 3)

Yes.

### clash(2, 2, 5, 3, 0, 4)

No.

### clash(2, 2, 5, 3, 0, 5)

No.

### clash(2, 2, 5, 3, 0, 6)

No.

### clash(2, 2, 5, 3, 1, 3)

Yes.

### clash(2, 2, 5, 3, 1, 4)

No.

### clash(2, 2, 5, 3, 1, 5)

No.

### clash(2, 2, 5, 3, 1, 6)

No.

### clash(2, 2, 5, 3, 2, 4)

No.

### clash(2, 2, 5, 3, 2, 5)

No.

### clash(2, 2, 5, 3, 2, 6)

No.

### clash(2, 2, 5, 3, 3, 5)

No.

### clash(2, 2, 5, 3, 3, 6)

No.

### clash(2, 2, 5, 3, 4, 6)

Yes.

### clash(2, 2, 6, 3, 0, 2)

Yes.

### clash(2, 2, 6, 3, 0, 3)

Yes.

### clash(2, 2, 6, 3, 0, 4)

No.

### clash(2, 2, 6, 3, 0, 5)

No.

### clash(2, 2, 6, 3, 0, 6)

No.

### clash(2, 2, 6, 3, 1, 3)

Yes.

### clash(2, 2, 6, 3, 1, 4)

No.

### clash(2, 2, 6, 3, 1, 5)

No.

### clash(2, 2, 6, 3, 1, 6)

No.

### clash(2, 2, 6, 3, 2, 4)

No.

### clash(2, 2, 6, 3, 2, 5)

No.

### clash(2, 2, 6, 3, 2, 6)

No.

### clash(2, 2, 6, 3, 3, 5)

No.

### clash(2, 2, 6, 3, 3, 6)

No.

### clash(2, 2, 6, 3, 4, 6)

No.

### clash(2, 3, 5, 3, 0, 2)

Yes.

### clash(2, 3, 5, 3, 0, 3)

Yes.

### clash(2, 3, 5, 3, 0, 4)

Yes.

### clash(2, 3, 5, 3, 0, 5)

No.

### clash(2, 3, 5, 3, 0, 6)

No.

### clash(2, 3, 5, 3, 1, 3)

Yes.

### clash(2, 3, 5, 3, 1, 4)

Yes.

### clash(2, 3, 5, 3, 1, 5)

No.

### clash(2, 3, 5, 3, 1, 6)

No.

### clash(2, 3, 5, 3, 2, 4)

Yes.

### clash(2, 3, 5, 3, 2, 5)

No.

### clash(2, 3, 5, 3, 2, 6)

No.

### clash(2, 3, 5, 3, 3, 5)

No.

### clash(2, 3, 5, 3, 3, 6)

No.

### clash(2, 3, 5, 3, 4, 6)

Yes.

### clash(2, 3, 6, 3, 0, 2)

Yes.

### clash(2, 3, 6, 3, 0, 3)

Yes.

### clash(2, 3, 6, 3, 0, 4)

Yes.

### clash(2, 3, 6, 3, 0, 5)

No.

### clash(2, 3, 6, 3, 0, 6)

No.

### clash(2, 3, 6, 3, 1, 3)

Yes.

### clash(2, 3, 6, 3, 1, 4)

Yes.

### clash(2, 3, 6, 3, 1, 5)

No.

### clash(2, 3, 6, 3, 1, 6)

No.

### clash(2, 3, 6, 3, 2, 4)

Yes.

### clash(2, 3, 6, 3, 2, 5)

No.

### clash(2, 3, 6, 3, 2, 6)

No.

### clash(2, 3, 6, 3, 3, 5)

No.

### clash(2, 3, 6, 3, 3, 6)

No.

### clash(2, 3, 6, 3, 4, 6)

No.

### clash(2, 4, 6, 3, 0, 2)

Yes.

### clash(2, 4, 6, 3, 0, 3)

Yes.

### clash(2, 4, 6, 3, 0, 4)

Yes.

### clash(2, 4, 6, 3, 0, 5)

Yes.

### clash(2, 4, 6, 3, 0, 6)

No.

### clash(2, 4, 6, 3, 1, 3)

Yes.

### clash(2, 4, 6, 3, 1, 4)

Yes.

### clash(2, 4, 6, 3, 1, 5)

Yes.

### clash(2, 4, 6, 3, 1, 6)

No.

### clash(2, 4, 6, 3, 2, 4)

Yes.

### clash(2, 4, 6, 3, 2, 5)

Yes.

### clash(2, 4, 6, 3, 2, 6)

No.

### clash(2, 4, 6, 3, 3, 5)

Yes.

### clash(2, 4, 6, 3, 3, 6)

No.

### clash(2, 4, 6, 3, 4, 6)

No.

### md:compare(lt, 3, 1)

No.

### md:order(3, 1, ?Y5)

- md:order(3, 1, "\>")

### md:srl\_compare(3, 1, ?Z5)

- md:srl\_compare(3, 1, "\>")

### md:compare(lt, 3, 2)

No.

### md:order(3, 2, ?A6)

- md:order(3, 2, "\>")

### md:srl\_compare(3, 2, ?B6)

- md:srl\_compare(3, 2, "\>")

### md:compare(lt, 3, 3)

No.

### md:order(3, 3, ?C6)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?D6)

- md:srl\_compare(3, 3, "=")

### md:number(0)

Yes.

### md:compare(le, md:native(`add(0, 3)`, \[0, 3\]), 0)

No.

### md:eval(md:native(`add(0, 3)`, \[0, 3\]), ?E6)

- md:eval(md:native(`add(0, 3)`, \[0, 3\]), 3)

### md:all\_native(\[0, 3\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(3, 0, ?F6)

- md:order(3, 0, "\>")

### md:srl\_compare(3, 0, ?G6)

- md:srl\_compare(3, 0, "\>")

### md:compare(le, md:native(`add(0, 3)`, \[0, 3\]), 1)

No.

### md:compare(le, md:native(`add(0, 3)`, \[0, 3\]), 2)

No.

### md:compare(le, md:native(`add(0, 3)`, \[0, 3\]), 3)

Yes.

### md:is(?H6, md:native(`add(3, 2)`, \[3, 2\]))

- md:is(5, md:native(`add(3, 2)`, \[3, 2\]))

### md:eval(md:native(`add(3, 2)`, \[3, 2\]), ?I6)

- md:eval(md:native(`add(3, 2)`, \[3, 2\]), 5)

### md:all\_native(\[3, 2\])

Yes.

### md:number(4)

Yes.

### md:compare(le, md:native(`add(0, 3)`, \[0, 3\]), 4)

Yes.

### md:order(3, 4, ?J6)

- md:order(3, 4, "\<")

### md:srl\_compare(3, 4, ?K6)

- md:srl\_compare(3, 4, "\<")

### md:is(?H6, md:native(`add(4, 2)`, \[4, 2\]))

- md:is(6, md:native(`add(4, 2)`, \[4, 2\]))

### md:eval(md:native(`add(4, 2)`, \[4, 2\]), ?L6)

- md:eval(md:native(`add(4, 2)`, \[4, 2\]), 6)

### md:all\_native(\[4, 2\])

Yes.

### md:compare(le, md:native(`add(0, 3)`, \[0, 3\]), 5)

Yes.

### md:order(3, 5, ?M6)

- md:order(3, 5, "\<")

### md:srl\_compare(3, 5, ?N6)

- md:srl\_compare(3, 5, "\<")

### md:is(?H6, md:native(`add(5, 2)`, \[5, 2\]))

- md:is(7, md:native(`add(5, 2)`, \[5, 2\]))

### md:eval(md:native(`add(5, 2)`, \[5, 2\]), ?O6)

- md:eval(md:native(`add(5, 2)`, \[5, 2\]), 7)

### md:all\_native(\[5, 2\])

Yes.

### md:compare(le, md:native(`add(0, 3)`, \[0, 3\]), 6)

Yes.

### md:order(3, 6, ?P6)

- md:order(3, 6, "\<")

### md:srl\_compare(3, 6, ?Q6)

- md:srl\_compare(3, 6, "\<")

### md:is(?H6, md:native(`add(6, 2)`, \[6, 2\]))

- md:is(8, md:native(`add(6, 2)`, \[6, 2\]))

### md:eval(md:native(`add(6, 2)`, \[6, 2\]), ?R6)

- md:eval(md:native(`add(6, 2)`, \[6, 2\]), 8)

### md:all\_native(\[6, 2\])

Yes.

### md:compare(le, md:native(`add(1, 3)`, \[1, 3\]), 0)

No.

### md:eval(md:native(`add(1, 3)`, \[1, 3\]), ?S6)

- md:eval(md:native(`add(1, 3)`, \[1, 3\]), 4)

### md:all\_native(\[1, 3\])

Yes.

### md:order(4, 0, ?T6)

- md:order(4, 0, "\>")

### md:srl\_compare(4, 0, ?U6)

- md:srl\_compare(4, 0, "\>")

### md:compare(le, md:native(`add(1, 3)`, \[1, 3\]), 1)

No.

### md:order(4, 1, ?V6)

- md:order(4, 1, "\>")

### md:srl\_compare(4, 1, ?W6)

- md:srl\_compare(4, 1, "\>")

### md:compare(le, md:native(`add(1, 3)`, \[1, 3\]), 2)

No.

### md:order(4, 2, ?X6)

- md:order(4, 2, "\>")

### md:srl\_compare(4, 2, ?Y6)

- md:srl\_compare(4, 2, "\>")

### md:compare(le, md:native(`add(1, 3)`, \[1, 3\]), 3)

No.

### md:order(4, 3, ?Z6)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?A7)

- md:srl\_compare(4, 3, "\>")

### md:compare(le, md:native(`add(1, 3)`, \[1, 3\]), 4)

Yes.

### md:order(4, 4, ?B7)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?C7)

- md:srl\_compare(4, 4, "=")

### md:compare(le, md:native(`add(1, 3)`, \[1, 3\]), 5)

Yes.

### md:order(4, 5, ?D7)

- md:order(4, 5, "\<")

### md:srl\_compare(4, 5, ?E7)

- md:srl\_compare(4, 5, "\<")

### md:compare(le, md:native(`add(1, 3)`, \[1, 3\]), 6)

Yes.

### md:order(4, 6, ?F7)

- md:order(4, 6, "\<")

### md:srl\_compare(4, 6, ?G7)

- md:srl\_compare(4, 6, "\<")

### md:compare(le, md:native(`add(2, 3)`, \[2, 3\]), 0)

No.

### md:eval(md:native(`add(2, 3)`, \[2, 3\]), ?H7)

- md:eval(md:native(`add(2, 3)`, \[2, 3\]), 5)

### md:all\_native(\[2, 3\])

Yes.

### md:order(5, 0, ?I7)

- md:order(5, 0, "\>")

### md:srl\_compare(5, 0, ?J7)

- md:srl\_compare(5, 0, "\>")

### md:compare(le, md:native(`add(2, 3)`, \[2, 3\]), 1)

No.

### md:order(5, 1, ?K7)

- md:order(5, 1, "\>")

### md:srl\_compare(5, 1, ?L7)

- md:srl\_compare(5, 1, "\>")

### md:compare(le, md:native(`add(2, 3)`, \[2, 3\]), 2)

No.

### md:order(5, 2, ?M7)

- md:order(5, 2, "\>")

### md:srl\_compare(5, 2, ?N7)

- md:srl\_compare(5, 2, "\>")

### md:compare(le, md:native(`add(2, 3)`, \[2, 3\]), 3)

No.

### md:order(5, 3, ?O7)

- md:order(5, 3, "\>")

### md:srl\_compare(5, 3, ?P7)

- md:srl\_compare(5, 3, "\>")

### md:compare(le, md:native(`add(2, 3)`, \[2, 3\]), 4)

No.

### md:order(5, 4, ?Q7)

- md:order(5, 4, "\>")

### md:srl\_compare(5, 4, ?R7)

- md:srl\_compare(5, 4, "\>")

### md:compare(le, md:native(`add(2, 3)`, \[2, 3\]), 5)

Yes.

### md:order(5, 5, ?S7)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?T7)

- md:srl\_compare(5, 5, "=")

### md:compare(le, md:native(`add(2, 3)`, \[2, 3\]), 6)

Yes.

### md:order(5, 6, ?U7)

- md:order(5, 6, "\<")

### md:srl\_compare(5, 6, ?V7)

- md:srl\_compare(5, 6, "\<")

### md:compare(le, md:native(`add(3, 3)`, \[3, 3\]), 0)

No.

### md:eval(md:native(`add(3, 3)`, \[3, 3\]), ?W7)

- md:eval(md:native(`add(3, 3)`, \[3, 3\]), 6)

### md:all\_native(\[3, 3\])

Yes.

### md:order(6, 0, ?X7)

- md:order(6, 0, "\>")

### md:srl\_compare(6, 0, ?Y7)

- md:srl\_compare(6, 0, "\>")

### md:compare(le, md:native(`add(3, 3)`, \[3, 3\]), 1)

No.

### md:order(6, 1, ?Z7)

- md:order(6, 1, "\>")

### md:srl\_compare(6, 1, ?A8)

- md:srl\_compare(6, 1, "\>")

### md:compare(le, md:native(`add(3, 3)`, \[3, 3\]), 2)

No.

### md:order(6, 2, ?B8)

- md:order(6, 2, "\>")

### md:srl\_compare(6, 2, ?C8)

- md:srl\_compare(6, 2, "\>")

### md:compare(le, md:native(`add(3, 3)`, \[3, 3\]), 3)

No.

### md:order(6, 3, ?D8)

- md:order(6, 3, "\>")

### md:srl\_compare(6, 3, ?E8)

- md:srl\_compare(6, 3, "\>")

### md:compare(le, md:native(`add(3, 3)`, \[3, 3\]), 4)

No.

### md:order(6, 4, ?F8)

- md:order(6, 4, "\>")

### md:srl\_compare(6, 4, ?G8)

- md:srl\_compare(6, 4, "\>")

### md:compare(le, md:native(`add(3, 3)`, \[3, 3\]), 5)

No.

### md:order(6, 5, ?H8)

- md:order(6, 5, "\>")

### md:srl\_compare(6, 5, ?I8)

- md:srl\_compare(6, 5, "\>")

### md:compare(le, md:native(`add(3, 3)`, \[3, 3\]), 6)

Yes.

### md:order(6, 6, ?J8)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?K8)

- md:srl\_compare(6, 6, "=")

### md:compare(le, md:native(`add(4, 3)`, \[4, 3\]), 0)

No.

### md:eval(md:native(`add(4, 3)`, \[4, 3\]), ?L8)

- md:eval(md:native(`add(4, 3)`, \[4, 3\]), 7)

### md:all\_native(\[4, 3\])

Yes.

### md:order(7, 0, ?M8)

- md:order(7, 0, "\>")

### md:srl\_compare(7, 0, ?N8)

- md:srl\_compare(7, 0, "\>")

### md:compare(le, md:native(`add(4, 3)`, \[4, 3\]), 1)

No.

### md:order(7, 1, ?O8)

- md:order(7, 1, "\>")

### md:srl\_compare(7, 1, ?P8)

- md:srl\_compare(7, 1, "\>")

### md:compare(le, md:native(`add(4, 3)`, \[4, 3\]), 2)

No.

### md:order(7, 2, ?Q8)

- md:order(7, 2, "\>")

### md:srl\_compare(7, 2, ?R8)

- md:srl\_compare(7, 2, "\>")

### md:compare(le, md:native(`add(4, 3)`, \[4, 3\]), 3)

No.

### md:order(7, 3, ?S8)

- md:order(7, 3, "\>")

### md:srl\_compare(7, 3, ?T8)

- md:srl\_compare(7, 3, "\>")

### md:compare(le, md:native(`add(4, 3)`, \[4, 3\]), 4)

No.

### md:order(7, 4, ?U8)

- md:order(7, 4, "\>")

### md:srl\_compare(7, 4, ?V8)

- md:srl\_compare(7, 4, "\>")

### md:compare(le, md:native(`add(4, 3)`, \[4, 3\]), 5)

No.

### md:order(7, 5, ?W8)

- md:order(7, 5, "\>")

### md:srl\_compare(7, 5, ?X8)

- md:srl\_compare(7, 5, "\>")

### md:compare(le, md:native(`add(4, 3)`, \[4, 3\]), 6)

No.

### md:order(7, 6, ?Y8)

- md:order(7, 6, "\>")

### md:srl\_compare(7, 6, ?Z8)

- md:srl\_compare(7, 6, "\>")

### md:compare(le, md:native(`add(5, 3)`, \[5, 3\]), 0)

No.

### md:eval(md:native(`add(5, 3)`, \[5, 3\]), ?A9)

- md:eval(md:native(`add(5, 3)`, \[5, 3\]), 8)

### md:all\_native(\[5, 3\])

Yes.

### md:order(8, 0, ?B9)

- md:order(8, 0, "\>")

### md:srl\_compare(8, 0, ?C9)

- md:srl\_compare(8, 0, "\>")

### md:compare(le, md:native(`add(5, 3)`, \[5, 3\]), 1)

No.

### md:order(8, 1, ?D9)

- md:order(8, 1, "\>")

### md:srl\_compare(8, 1, ?E9)

- md:srl\_compare(8, 1, "\>")

### md:compare(le, md:native(`add(5, 3)`, \[5, 3\]), 2)

No.

### md:order(8, 2, ?F9)

- md:order(8, 2, "\>")

### md:srl\_compare(8, 2, ?G9)

- md:srl\_compare(8, 2, "\>")

### md:compare(le, md:native(`add(5, 3)`, \[5, 3\]), 3)

No.

### md:order(8, 3, ?H9)

- md:order(8, 3, "\>")

### md:srl\_compare(8, 3, ?I9)

- md:srl\_compare(8, 3, "\>")

### md:compare(le, md:native(`add(5, 3)`, \[5, 3\]), 4)

No.

### md:order(8, 4, ?J9)

- md:order(8, 4, "\>")

### md:srl\_compare(8, 4, ?K9)

- md:srl\_compare(8, 4, "\>")

### md:compare(le, md:native(`add(5, 3)`, \[5, 3\]), 5)

No.

### md:order(8, 5, ?L9)

- md:order(8, 5, "\>")

### md:srl\_compare(8, 5, ?M9)

- md:srl\_compare(8, 5, "\>")

### md:compare(le, md:native(`add(5, 3)`, \[5, 3\]), 6)

No.

### md:order(8, 6, ?N9)

- md:order(8, 6, "\>")

### md:srl\_compare(8, 6, ?O9)

- md:srl\_compare(8, 6, "\>")

### md:compare(le, md:native(`add(6, 3)`, \[6, 3\]), 0)

No.

### md:eval(md:native(`add(6, 3)`, \[6, 3\]), ?P9)

- md:eval(md:native(`add(6, 3)`, \[6, 3\]), 9)

### md:all\_native(\[6, 3\])

Yes.

### md:order(9, 0, ?Q9)

- md:order(9, 0, "\>")

### md:srl\_compare(9, 0, ?R9)

- md:srl\_compare(9, 0, "\>")

### md:compare(le, md:native(`add(6, 3)`, \[6, 3\]), 1)

No.

### md:order(9, 1, ?S9)

- md:order(9, 1, "\>")

### md:srl\_compare(9, 1, ?T9)

- md:srl\_compare(9, 1, "\>")

### md:compare(le, md:native(`add(6, 3)`, \[6, 3\]), 2)

No.

### md:order(9, 2, ?U9)

- md:order(9, 2, "\>")

### md:srl\_compare(9, 2, ?V9)

- md:srl\_compare(9, 2, "\>")

### md:compare(le, md:native(`add(6, 3)`, \[6, 3\]), 3)

No.

### md:order(9, 3, ?W9)

- md:order(9, 3, "\>")

### md:srl\_compare(9, 3, ?X9)

- md:srl\_compare(9, 3, "\>")

### md:compare(le, md:native(`add(6, 3)`, \[6, 3\]), 4)

No.

### md:order(9, 4, ?Y9)

- md:order(9, 4, "\>")

### md:srl\_compare(9, 4, ?Z9)

- md:srl\_compare(9, 4, "\>")

### md:compare(le, md:native(`add(6, 3)`, \[6, 3\]), 5)

No.

### md:compare(le, md:native(`add(6, 3)`, \[6, 3\]), 6)

No.

### md:compare(le, md:native(`add(0, 2)`, \[0, 2\]), 0)

No.

### md:eval(md:native(`add(0, 2)`, \[0, 2\]), ?A10)

- md:eval(md:native(`add(0, 2)`, \[0, 2\]), 2)

### md:all\_native(\[0, 2\])

Yes.

### md:order(2, 0, ?B10)

- md:order(2, 0, "\>")

### md:srl\_compare(2, 0, ?C10)

- md:srl\_compare(2, 0, "\>")

### md:compare(le, md:native(`add(0, 2)`, \[0, 2\]), 1)

No.

### md:compare(le, md:native(`add(0, 2)`, \[0, 2\]), 2)

Yes.

### md:is(?H6, md:native(`add(2, 4)`, \[2, 4\]))

- md:is(6, md:native(`add(2, 4)`, \[2, 4\]))

### md:eval(md:native(`add(2, 4)`, \[2, 4\]), ?D10)

- md:eval(md:native(`add(2, 4)`, \[2, 4\]), 6)

### md:all\_native(\[2, 4\])

Yes.

### md:compare(le, md:native(`add(0, 2)`, \[0, 2\]), 3)

Yes.

### md:is(?H6, md:native(`add(3, 4)`, \[3, 4\]))

- md:is(7, md:native(`add(3, 4)`, \[3, 4\]))

### md:eval(md:native(`add(3, 4)`, \[3, 4\]), ?E10)

- md:eval(md:native(`add(3, 4)`, \[3, 4\]), 7)

### md:all\_native(\[3, 4\])

Yes.

### md:compare(le, md:native(`add(0, 2)`, \[0, 2\]), 4)

Yes.

### md:order(2, 4, ?F10)

- md:order(2, 4, "\<")

### md:srl\_compare(2, 4, ?G10)

- md:srl\_compare(2, 4, "\<")

### md:is(?H6, md:native(`add(4, 4)`, \[4, 4\]))

- md:is(8, md:native(`add(4, 4)`, \[4, 4\]))

### md:eval(md:native(`add(4, 4)`, \[4, 4\]), ?H10)

- md:eval(md:native(`add(4, 4)`, \[4, 4\]), 8)

### md:all\_native(\[4, 4\])

Yes.

### md:compare(le, md:native(`add(0, 2)`, \[0, 2\]), 5)

Yes.

### md:order(2, 5, ?I10)

- md:order(2, 5, "\<")

### md:srl\_compare(2, 5, ?J10)

- md:srl\_compare(2, 5, "\<")

### md:is(?H6, md:native(`add(5, 4)`, \[5, 4\]))

- md:is(9, md:native(`add(5, 4)`, \[5, 4\]))

### md:eval(md:native(`add(5, 4)`, \[5, 4\]), ?K10)

- md:eval(md:native(`add(5, 4)`, \[5, 4\]), 9)

### md:all\_native(\[5, 4\])

Yes.

### md:compare(le, md:native(`add(0, 2)`, \[0, 2\]), 6)

Yes.

### md:order(2, 6, ?L10)

- md:order(2, 6, "\<")

### md:srl\_compare(2, 6, ?M10)

- md:srl\_compare(2, 6, "\<")

### md:is(?H6, md:native(`add(6, 4)`, \[6, 4\]))

- md:is(10, md:native(`add(6, 4)`, \[6, 4\]))

### md:eval(md:native(`add(6, 4)`, \[6, 4\]), ?N10)

- md:eval(md:native(`add(6, 4)`, \[6, 4\]), 10)

### md:all\_native(\[6, 4\])

Yes.

### md:compare(le, md:native(`add(1, 2)`, \[1, 2\]), 0)

No.

### md:eval(md:native(`add(1, 2)`, \[1, 2\]), ?O10)

- md:eval(md:native(`add(1, 2)`, \[1, 2\]), 3)

### md:all\_native(\[1, 2\])

Yes.

### md:compare(le, md:native(`add(1, 2)`, \[1, 2\]), 1)

No.

### md:compare(le, md:native(`add(1, 2)`, \[1, 2\]), 2)

No.

### md:compare(le, md:native(`add(1, 2)`, \[1, 2\]), 3)

Yes.

### md:compare(le, md:native(`add(1, 2)`, \[1, 2\]), 4)

Yes.

### md:compare(le, md:native(`add(1, 2)`, \[1, 2\]), 5)

Yes.

### md:compare(le, md:native(`add(1, 2)`, \[1, 2\]), 6)

Yes.

### md:compare(le, md:native(`add(2, 2)`, \[2, 2\]), 0)

No.

### md:eval(md:native(`add(2, 2)`, \[2, 2\]), ?P10)

- md:eval(md:native(`add(2, 2)`, \[2, 2\]), 4)

### md:all\_native(\[2, 2\])

Yes.

### md:compare(le, md:native(`add(2, 2)`, \[2, 2\]), 1)

No.

### md:compare(le, md:native(`add(2, 2)`, \[2, 2\]), 2)

No.

### md:compare(le, md:native(`add(2, 2)`, \[2, 2\]), 3)

No.

### md:compare(le, md:native(`add(2, 2)`, \[2, 2\]), 4)

Yes.

### md:compare(le, md:native(`add(2, 2)`, \[2, 2\]), 5)

Yes.

### md:compare(le, md:native(`add(2, 2)`, \[2, 2\]), 6)

Yes.

### md:compare(le, md:native(`add(3, 2)`, \[3, 2\]), 0)

No.

### md:compare(le, md:native(`add(3, 2)`, \[3, 2\]), 1)

No.

### md:compare(le, md:native(`add(3, 2)`, \[3, 2\]), 2)

No.

### md:compare(le, md:native(`add(3, 2)`, \[3, 2\]), 3)

No.

### md:compare(le, md:native(`add(3, 2)`, \[3, 2\]), 4)

No.

### md:compare(le, md:native(`add(3, 2)`, \[3, 2\]), 5)

Yes.

### md:compare(le, md:native(`add(3, 2)`, \[3, 2\]), 6)

Yes.

### md:compare(le, md:native(`add(4, 2)`, \[4, 2\]), 0)

No.

### md:compare(le, md:native(`add(4, 2)`, \[4, 2\]), 1)

No.

### md:compare(le, md:native(`add(4, 2)`, \[4, 2\]), 2)

No.

### md:compare(le, md:native(`add(4, 2)`, \[4, 2\]), 3)

No.

### md:compare(le, md:native(`add(4, 2)`, \[4, 2\]), 4)

No.

### md:compare(le, md:native(`add(4, 2)`, \[4, 2\]), 5)

No.

### md:compare(le, md:native(`add(4, 2)`, \[4, 2\]), 6)

Yes.

### md:compare(le, md:native(`add(5, 2)`, \[5, 2\]), 0)

No.

### md:compare(le, md:native(`add(5, 2)`, \[5, 2\]), 1)

No.

### md:compare(le, md:native(`add(5, 2)`, \[5, 2\]), 2)

No.

### md:compare(le, md:native(`add(5, 2)`, \[5, 2\]), 3)

No.

### md:compare(le, md:native(`add(5, 2)`, \[5, 2\]), 4)

No.

### md:compare(le, md:native(`add(5, 2)`, \[5, 2\]), 5)

No.

### md:compare(le, md:native(`add(5, 2)`, \[5, 2\]), 6)

No.

### md:compare(le, md:native(`add(6, 2)`, \[6, 2\]), 0)

No.

### md:compare(le, md:native(`add(6, 2)`, \[6, 2\]), 1)

No.

### md:compare(le, md:native(`add(6, 2)`, \[6, 2\]), 2)

No.

### md:compare(le, md:native(`add(6, 2)`, \[6, 2\]), 3)

No.

### md:compare(le, md:native(`add(6, 2)`, \[6, 2\]), 4)

No.

### md:compare(le, md:native(`add(6, 2)`, \[6, 2\]), 5)

No.

### md:compare(le, md:native(`add(6, 2)`, \[6, 2\]), 6)

No.

### md:is(?H6, md:native(`add(2, 3)`, \[2, 3\]))

- md:is(5, md:native(`add(2, 3)`, \[2, 3\]))

### md:is(?H6, md:native(`add(3, 3)`, \[3, 3\]))

- md:is(6, md:native(`add(3, 3)`, \[3, 3\]))

### md:is(?H6, md:native(`add(4, 3)`, \[4, 3\]))

- md:is(7, md:native(`add(4, 3)`, \[4, 3\]))

### md:is(?H6, md:native(`add(5, 3)`, \[5, 3\]))

- md:is(8, md:native(`add(5, 3)`, \[5, 3\]))

### md:is(?H6, md:native(`add(6, 3)`, \[6, 3\]))

- md:is(9, md:native(`add(6, 3)`, \[6, 3\]))

### busy(?Q10, ?R10, ?S10, ?T10, ?U10, ?V10)

- busy(1, 0, 3, mill, 0, 3)
- busy(1, 0, 4, mill, 0, 3)
- busy(1, 0, 5, mill, 0, 3)
- busy(1, 0, 6, mill, 0, 3)
- busy(1, 1, 4, mill, 1, 4)
- busy(1, 1, 5, mill, 1, 4)
- busy(1, 1, 6, mill, 1, 4)
- busy(1, 2, 5, mill, 2, 5)
- busy(1, 2, 6, mill, 2, 5)
- busy(1, 3, 6, mill, 3, 6)
- busy(2, 0, 2, lathe, 0, 2)
- busy(2, 0, 3, lathe, 0, 2)
- busy(2, 0, 4, lathe, 0, 2)
- busy(2, 0, 5, lathe, 0, 2)
- busy(2, 0, 6, lathe, 0, 2)
- busy(2, 1, 3, lathe, 1, 3)
- busy(2, 1, 4, lathe, 1, 3)
- busy(2, 1, 5, lathe, 1, 3)
- busy(2, 1, 6, lathe, 1, 3)
- busy(2, 2, 4, lathe, 2, 4)
- busy(2, 2, 5, lathe, 2, 4)
- busy(2, 2, 6, lathe, 2, 4)
- busy(2, 3, 5, lathe, 3, 5)
- busy(2, 3, 6, lathe, 3, 5)
- busy(2, 4, 6, lathe, 4, 6)
- busy(3, 0, 2, mill, 0, 2)
- busy(3, 0, 3, mill, 0, 2)
- busy(3, 0, 4, mill, 0, 2)
- busy(3, 0, 5, mill, 0, 2)
- busy(3, 0, 6, mill, 0, 2)
- busy(3, 1, 3, mill, 1, 3)
- busy(3, 1, 4, mill, 1, 3)
- busy(3, 1, 5, mill, 1, 3)
- busy(3, 1, 6, mill, 1, 3)
- busy(3, 2, 4, mill, 2, 4)
- busy(3, 2, 5, mill, 2, 4)
- busy(3, 2, 6, mill, 2, 4)
- busy(3, 3, 5, mill, 3, 5)
- busy(3, 3, 6, mill, 3, 5)
- busy(3, 4, 6, mill, 4, 6)
- busy(1, 0, 3, lathe, 3, 5)
- busy(1, 0, 4, lathe, 4, 6)
- busy(1, 0, 5, lathe, 5, 7)
- busy(1, 0, 6, lathe, 6, 8)
- busy(1, 1, 4, lathe, 4, 6)
- busy(1, 1, 5, lathe, 5, 7)
- busy(1, 1, 6, lathe, 6, 8)
- busy(1, 2, 5, lathe, 5, 7)
- busy(1, 2, 6, lathe, 6, 8)
- busy(1, 3, 6, lathe, 6, 8)
- busy(2, 0, 2, mill, 2, 6)
- busy(2, 0, 3, mill, 3, 7)
- busy(2, 0, 4, mill, 4, 8)
- busy(2, 0, 5, mill, 5, 9)
- busy(2, 0, 6, mill, 6, 10)
- busy(2, 1, 3, mill, 3, 7)
- busy(2, 1, 4, mill, 4, 8)
- busy(2, 1, 5, mill, 5, 9)
- busy(2, 1, 6, mill, 6, 10)
- busy(2, 2, 4, mill, 4, 8)
- busy(2, 2, 5, mill, 5, 9)
- busy(2, 2, 6, mill, 6, 10)
- busy(2, 3, 5, mill, 5, 9)
- busy(2, 3, 6, mill, 6, 10)
- busy(2, 4, 6, mill, 6, 10)
- busy(3, 0, 2, lathe, 2, 5)
- busy(3, 0, 3, lathe, 3, 6)
- busy(3, 0, 4, lathe, 4, 7)
- busy(3, 0, 5, lathe, 5, 8)
- busy(3, 0, 6, lathe, 6, 9)
- busy(3, 1, 3, lathe, 3, 6)
- busy(3, 1, 4, lathe, 4, 7)
- busy(3, 1, 5, lathe, 5, 8)
- busy(3, 1, 6, lathe, 6, 9)
- busy(3, 2, 4, lathe, 4, 7)
- busy(3, 2, 5, lathe, 5, 8)
- busy(3, 2, 6, lathe, 6, 9)
- busy(3, 3, 5, lathe, 5, 8)
- busy(3, 3, 6, lathe, 6, 9)
- busy(3, 4, 6, lathe, 6, 9)

### busy(?W10, ?X10, ?Y10, mill, ?Z10, ?A11)

- busy(1, 0, 3, mill, 0, 3)
- busy(1, 0, 4, mill, 0, 3)
- busy(1, 0, 5, mill, 0, 3)
- busy(1, 0, 6, mill, 0, 3)
- busy(1, 1, 4, mill, 1, 4)
- busy(1, 1, 5, mill, 1, 4)
- busy(1, 1, 6, mill, 1, 4)
- busy(1, 2, 5, mill, 2, 5)
- busy(1, 2, 6, mill, 2, 5)
- busy(1, 3, 6, mill, 3, 6)
- busy(3, 0, 2, mill, 0, 2)
- busy(3, 0, 3, mill, 0, 2)
- busy(3, 0, 4, mill, 0, 2)
- busy(3, 0, 5, mill, 0, 2)
- busy(3, 0, 6, mill, 0, 2)
- busy(3, 1, 3, mill, 1, 3)
- busy(3, 1, 4, mill, 1, 3)
- busy(3, 1, 5, mill, 1, 3)
- busy(3, 1, 6, mill, 1, 3)
- busy(3, 2, 4, mill, 2, 4)
- busy(3, 2, 5, mill, 2, 4)
- busy(3, 2, 6, mill, 2, 4)
- busy(3, 3, 5, mill, 3, 5)
- busy(3, 3, 6, mill, 3, 5)
- busy(3, 4, 6, mill, 4, 6)
- busy(2, 0, 2, mill, 2, 6)
- busy(2, 0, 3, mill, 3, 7)
- busy(2, 0, 4, mill, 4, 8)
- busy(2, 0, 5, mill, 5, 9)
- busy(2, 0, 6, mill, 6, 10)
- busy(2, 1, 3, mill, 3, 7)
- busy(2, 1, 4, mill, 4, 8)
- busy(2, 1, 5, mill, 5, 9)
- busy(2, 1, 6, mill, 6, 10)
- busy(2, 2, 4, mill, 4, 8)
- busy(2, 2, 5, mill, 5, 9)
- busy(2, 2, 6, mill, 6, 10)
- busy(2, 3, 5, mill, 5, 9)
- busy(2, 3, 6, mill, 6, 10)
- busy(2, 4, 6, mill, 6, 10)

### md:ordered(0)

Yes.

### md:compare(lt, 0, 2)

Yes.

### md:order(0, 2, ?B11)

- md:order(0, 2, "\<")

### md:srl\_compare(0, 2, ?C11)

- md:srl\_compare(0, 2, "\<")

### md:compare(lt, 0, 3)

Yes.

### md:order(0, 3, ?D11)

- md:order(0, 3, "\<")

### md:srl\_compare(0, 3, ?E11)

- md:srl\_compare(0, 3, "\<")

### md:ordered(4)

Yes.

### md:compare(lt, 0, 4)

Yes.

### md:order(0, 4, ?F11)

- md:order(0, 4, "\<")

### md:srl\_compare(0, 4, ?G11)

- md:srl\_compare(0, 4, "\<")

### md:ordered(5)

Yes.

### md:compare(lt, 0, 5)

Yes.

### md:order(0, 5, ?H11)

- md:order(0, 5, "\<")

### md:srl\_compare(0, 5, ?I11)

- md:srl\_compare(0, 5, "\<")

### md:ordered(6)

Yes.

### md:compare(lt, 0, 6)

Yes.

### md:order(0, 6, ?J11)

- md:order(0, 6, "\<")

### md:srl\_compare(0, 6, ?K11)

- md:srl\_compare(0, 6, "\<")

### md:compare(lt, 4, 3)

No.

### md:ordered(7)

Yes.

### md:compare(lt, 0, 7)

Yes.

### md:order(0, 7, ?L11)

- md:order(0, 7, "\<")

### md:srl\_compare(0, 7, ?M11)

- md:srl\_compare(0, 7, "\<")

### md:ordered(8)

Yes.

### md:compare(lt, 0, 8)

Yes.

### md:order(0, 8, ?N11)

- md:order(0, 8, "\<")

### md:srl\_compare(0, 8, ?O11)

- md:srl\_compare(0, 8, "\<")

### md:compare(lt, 0, 9)

Yes.

### md:order(0, 9, ?P11)

- md:order(0, 9, "\<")

### md:srl\_compare(0, 9, ?Q11)

- md:srl\_compare(0, 9, "\<")

### md:compare(lt, 5, 3)

No.

### md:compare(lt, 0, 10)

Yes.

### md:order(0, 10, ?R11)

- md:order(0, 10, "\<")

### md:srl\_compare(0, 10, ?S11)

- md:srl\_compare(0, 10, "\<")

### md:compare(lt, 6, 3)

No.

### md:compare(lt, 1, 4)

Yes.

### md:order(1, 4, ?T11)

- md:order(1, 4, "\<")

### md:srl\_compare(1, 4, ?U11)

- md:srl\_compare(1, 4, "\<")

### md:compare(lt, 2, 4)

Yes.

### md:compare(lt, 1, 5)

Yes.

### md:order(1, 5, ?V11)

- md:order(1, 5, "\<")

### md:srl\_compare(1, 5, ?W11)

- md:srl\_compare(1, 5, "\<")

### md:compare(lt, 3, 4)

Yes.

### md:compare(lt, 1, 6)

Yes.

### md:order(1, 6, ?X11)

- md:order(1, 6, "\<")

### md:srl\_compare(1, 6, ?Y11)

- md:srl\_compare(1, 6, "\<")

### md:compare(lt, 4, 4)

No.

### md:compare(lt, 1, 7)

Yes.

### md:order(1, 7, ?Z11)

- md:order(1, 7, "\<")

### md:srl\_compare(1, 7, ?A12)

- md:srl\_compare(1, 7, "\<")

### md:compare(lt, 1, 8)

Yes.

### md:order(1, 8, ?B12)

- md:order(1, 8, "\<")

### md:srl\_compare(1, 8, ?C12)

- md:srl\_compare(1, 8, "\<")

### md:compare(lt, 1, 9)

Yes.

### md:order(1, 9, ?D12)

- md:order(1, 9, "\<")

### md:srl\_compare(1, 9, ?E12)

- md:srl\_compare(1, 9, "\<")

### md:compare(lt, 5, 4)

No.

### md:compare(lt, 1, 10)

Yes.

### md:order(1, 10, ?F12)

- md:order(1, 10, "\<")

### md:srl\_compare(1, 10, ?G12)

- md:srl\_compare(1, 10, "\<")

### md:compare(lt, 6, 4)

No.

### md:compare(lt, 2, 5)

Yes.

### md:compare(lt, 3, 5)

Yes.

### md:compare(lt, 2, 6)

Yes.

### md:compare(lt, 4, 5)

Yes.

### md:compare(lt, 2, 7)

Yes.

### md:order(2, 7, ?H12)

- md:order(2, 7, "\<")

### md:srl\_compare(2, 7, ?I12)

- md:srl\_compare(2, 7, "\<")

### md:compare(lt, 2, 8)

Yes.

### md:order(2, 8, ?J12)

- md:order(2, 8, "\<")

### md:srl\_compare(2, 8, ?K12)

- md:srl\_compare(2, 8, "\<")

### md:compare(lt, 2, 9)

Yes.

### md:order(2, 9, ?L12)

- md:order(2, 9, "\<")

### md:srl\_compare(2, 9, ?M12)

- md:srl\_compare(2, 9, "\<")

### md:compare(lt, 5, 5)

No.

### md:compare(lt, 2, 10)

Yes.

### md:order(2, 10, ?N12)

- md:order(2, 10, "\<")

### md:srl\_compare(2, 10, ?O12)

- md:srl\_compare(2, 10, "\<")

### md:compare(lt, 6, 5)

No.

### md:compare(lt, 3, 6)

Yes.

### md:compare(lt, 4, 6)

Yes.

### md:compare(lt, 3, 7)

Yes.

### md:order(3, 7, ?P12)

- md:order(3, 7, "\<")

### md:srl\_compare(3, 7, ?Q12)

- md:srl\_compare(3, 7, "\<")

### md:compare(lt, 3, 8)

Yes.

### md:order(3, 8, ?R12)

- md:order(3, 8, "\<")

### md:srl\_compare(3, 8, ?S12)

- md:srl\_compare(3, 8, "\<")

### md:compare(lt, 3, 9)

Yes.

### md:order(3, 9, ?T12)

- md:order(3, 9, "\<")

### md:srl\_compare(3, 9, ?U12)

- md:srl\_compare(3, 9, "\<")

### md:compare(lt, 5, 6)

Yes.

### md:compare(lt, 3, 10)

Yes.

### md:order(3, 10, ?V12)

- md:order(3, 10, "\<")

### md:srl\_compare(3, 10, ?W12)

- md:srl\_compare(3, 10, "\<")

### md:compare(lt, 6, 6)

No.

### busy(?W10, ?X10, ?Y10, lathe, ?Z10, ?A11)

- busy(2, 0, 2, lathe, 0, 2)
- busy(2, 0, 3, lathe, 0, 2)
- busy(2, 0, 4, lathe, 0, 2)
- busy(2, 0, 5, lathe, 0, 2)
- busy(2, 0, 6, lathe, 0, 2)
- busy(2, 1, 3, lathe, 1, 3)
- busy(2, 1, 4, lathe, 1, 3)
- busy(2, 1, 5, lathe, 1, 3)
- busy(2, 1, 6, lathe, 1, 3)
- busy(2, 2, 4, lathe, 2, 4)
- busy(2, 2, 5, lathe, 2, 4)
- busy(2, 2, 6, lathe, 2, 4)
- busy(2, 3, 5, lathe, 3, 5)
- busy(2, 3, 6, lathe, 3, 5)
- busy(2, 4, 6, lathe, 4, 6)
- busy(1, 0, 3, lathe, 3, 5)
- busy(1, 0, 4, lathe, 4, 6)
- busy(1, 0, 5, lathe, 5, 7)
- busy(1, 0, 6, lathe, 6, 8)
- busy(1, 1, 4, lathe, 4, 6)
- busy(1, 1, 5, lathe, 5, 7)
- busy(1, 1, 6, lathe, 6, 8)
- busy(1, 2, 5, lathe, 5, 7)
- busy(1, 2, 6, lathe, 6, 8)
- busy(1, 3, 6, lathe, 6, 8)
- busy(3, 0, 2, lathe, 2, 5)
- busy(3, 0, 3, lathe, 3, 6)
- busy(3, 0, 4, lathe, 4, 7)
- busy(3, 0, 5, lathe, 5, 8)
- busy(3, 0, 6, lathe, 6, 9)
- busy(3, 1, 3, lathe, 3, 6)
- busy(3, 1, 4, lathe, 4, 7)
- busy(3, 1, 5, lathe, 5, 8)
- busy(3, 1, 6, lathe, 6, 9)
- busy(3, 2, 4, lathe, 4, 7)
- busy(3, 2, 5, lathe, 5, 8)
- busy(3, 2, 6, lathe, 6, 9)
- busy(3, 3, 5, lathe, 5, 8)
- busy(3, 3, 6, lathe, 6, 9)
- busy(3, 4, 6, lathe, 6, 9)

### md:compare(lt, 4, 2)

No.

### md:compare(lt, 5, 2)

No.

### md:compare(lt, 6, 2)

No.

### md:compare(lt, 4, 7)

Yes.

### md:order(4, 7, ?X12)

- md:order(4, 7, "\<")

### md:srl\_compare(4, 7, ?Y12)

- md:srl\_compare(4, 7, "\<")

### md:compare(lt, 4, 8)

Yes.

### md:order(4, 8, ?Z12)

- md:order(4, 8, "\<")

### md:srl\_compare(4, 8, ?A13)

- md:srl\_compare(4, 8, "\<")

### md:compare(lt, 4, 9)

Yes.

### md:order(4, 9, ?B13)

- md:order(4, 9, "\<")

### md:srl\_compare(4, 9, ?C13)

- md:srl\_compare(4, 9, "\<")

### md:compare(lt, 5, 7)

Yes.

### md:order(5, 7, ?D13)

- md:order(5, 7, "\<")

### md:srl\_compare(5, 7, ?E13)

- md:srl\_compare(5, 7, "\<")

### md:compare(lt, 5, 8)

Yes.

### md:order(5, 8, ?F13)

- md:order(5, 8, "\<")

### md:srl\_compare(5, 8, ?G13)

- md:srl\_compare(5, 8, "\<")

### md:compare(lt, 5, 9)

Yes.

### md:compare(lt, 6, 7)

Yes.

### md:order(6, 7, ?H13)

- md:order(6, 7, "\<")

### md:srl\_compare(6, 7, ?I13)

- md:srl\_compare(6, 7, "\<")

### md:compare(lt, 6, 8)

Yes.

### md:order(6, 8, ?J13)

- md:order(6, 8, "\<")

### md:srl\_compare(6, 8, ?K13)

- md:srl\_compare(6, 8, "\<")

### md:compare(lt, 6, 9)

Yes.

### md:is(?L13, md:native(`add(0, 3)`, \[0, 3\]))

- md:is(3, md:native(`add(0, 3)`, \[0, 3\]))

### md:is(?L13, md:native(`add(1, 3)`, \[1, 3\]))

- md:is(4, md:native(`add(1, 3)`, \[1, 3\]))

### md:is(?L13, md:native(`add(0, 2)`, \[0, 2\]))

- md:is(2, md:native(`add(0, 2)`, \[0, 2\]))

### md:is(?L13, md:native(`add(1, 2)`, \[1, 2\]))

- md:is(3, md:native(`add(1, 2)`, \[1, 2\]))

### md:is(?L13, md:native(`add(2, 2)`, \[2, 2\]))

- md:is(4, md:native(`add(2, 2)`, \[2, 2\]))

### question 2(?M13, ?N13, ?O13, ?P13)

- question 2(9, \[0, 3\], \[0, 5\], \[3, 5\])
- question 2(9, \[0, 3\], \[0, 5\], \[3, 6\])
- question 2(9, \[0, 3\], \[1, 5\], \[3, 5\])
- question 2(9, \[0, 3\], \[1, 5\], \[3, 6\])
- question 2(9, \[0, 4\], \[0, 5\], \[3, 6\])
- question 2(9, \[0, 4\], \[1, 5\], \[3, 6\])
- question 2(9, \[0, 4\], \[2, 5\], \[3, 6\])
- question 2(9, \[2, 5\], \[0, 5\], \[0, 2\])
- question 2(9, \[2, 6\], \[0, 5\], \[0, 2\])
- question 2(9, \[2, 6\], \[0, 5\], \[0, 3\])
- question 2(9, \[2, 6\], \[1, 5\], \[0, 3\])

### optimal(?Q13, ?R13, ?S13, ?T13)

- optimal(9, \[0, 3\], \[0, 5\], \[3, 5\])
- optimal(9, \[0, 3\], \[0, 5\], \[3, 6\])
- optimal(9, \[0, 3\], \[1, 5\], \[3, 5\])
- optimal(9, \[0, 3\], \[1, 5\], \[3, 6\])
- optimal(9, \[0, 4\], \[0, 5\], \[3, 6\])
- optimal(9, \[0, 4\], \[1, 5\], \[3, 6\])
- optimal(9, \[0, 4\], \[2, 5\], \[3, 6\])
- optimal(9, \[2, 5\], \[0, 5\], \[0, 2\])
- optimal(9, \[2, 6\], \[0, 5\], \[0, 2\])
- optimal(9, \[2, 6\], \[0, 5\], \[0, 3\])
- optimal(9, \[2, 6\], \[1, 5\], \[0, 3\])

### schedule(9, ?U13, ?V13, ?W13)

- schedule(9, \[0, 3\], \[0, 5\], \[3, 5\])
- schedule(9, \[0, 3\], \[0, 5\], \[3, 6\])
- schedule(9, \[0, 3\], \[1, 5\], \[3, 5\])
- schedule(9, \[0, 3\], \[1, 5\], \[3, 6\])
- schedule(9, \[0, 4\], \[0, 5\], \[3, 6\])
- schedule(9, \[0, 4\], \[1, 5\], \[3, 6\])
- schedule(9, \[0, 4\], \[2, 5\], \[3, 6\])
- schedule(9, \[2, 5\], \[0, 5\], \[0, 2\])
- schedule(9, \[2, 6\], \[0, 5\], \[0, 2\])
- schedule(9, \[2, 6\], \[0, 5\], \[0, 3\])
- schedule(9, \[2, 6\], \[1, 5\], \[0, 3\])

### question 3(?X13)

- question 3(35)

### plans(?Y13)

- plans(35)

### md:count(\[\[9, \[0, 3\], \[0, 5\], \[3, 5\]\], \[9, \[0, 3\], \[0, 5\], \[3, 6\]\], \[9, \[0, 3\], \[1, 5\], \[3, 5\]\], \[9, \[0, 3\], \[1, 5\], \[3, 6\]\], \[9, \[0, 4\], \[0, 5\], \[3, 6\]\], \[9, \[0, 4\], \[1, 5\], \[3, 6\]\], \[9, \[0, 4\], \[2, 5\], \[3, 6\]\], \[9, \[2, 5\], \[0, 5\], \[0, 2\]\], \[9, \[2, 6\], \[0, 5\], \[0, 2\]\], \[9, \[2, 6\], \[0, 5\], \[0, 3\]\], \[9, \[2, 6\], \[1, 5\], \[0, 3\]\], \[10, \[0, 3\], \[0, 6\], \[3, 5\]\], \[10, \[0, 3\], \[0, 6\], \[3, 6\]\], \[10, \[0, 3\], \[0, 6\], \[4, 6\]\], \[10, \[0, 3\], \[1, 6\], \[3, 5\]\], \[10, \[0, 3\], \[1, 6\], \[3, 6\]\], \[10, \[0, 3\], \[1, 6\], \[4, 6\]\], \[10, \[0, 4\], \[0, 6\], \[3, 6\]\], \[10, \[0, 4\], \[0, 6\], \[4, 6\]\], \[10, \[0, 4\], \[1, 6\], \[3, 6\]\], \[10, \[0, 4\], \[1, 6\], \[4, 6\]\], \[10, \[0, 4\], \[2, 6\], \[3, 6\]\], \[10, \[0, 4\], \[2, 6\], \[4, 6\]\], \[10, \[1, 4\], \[0, 6\], \[4, 6\]\], \[10, \[1, 4\], \[1, 6\], \[4, 6\]\], \[10, \[1, 4\], \[2, 6\], \[4, 6\]\], \[10, \[2, 5\], \[0, 6\], \[0, 2\]\], \[10, \[2, 6\], \[0, 6\], \[0, 2\]\], \[10, \[2, 6\], \[0, 6\], \[0, 3\]\], \[10, \[2, 6\], \[1, 6\], \[0, 3\]\], \[10, \[3, 6\], \[0, 6\], \[0, 2\]\], \[10, \[3, 6\], \[0, 6\], \[0, 3\]\], \[10, \[3, 6\], \[0, 6\], \[1, 3\]\], \[10, \[3, 6\], \[1, 6\], \[0, 3\]\], \[10, \[3, 6\], \[1, 6\], \[1, 3\]\]\], ?Z13)

- md:count(\[\[9, \[0, 3\], \[0, 5\], \[3, 5\]\], \[9, \[0, 3\], \[0, 5\], \[3, 6\]\], \[9, \[0, 3\], \[1, 5\], \[3, 5\]\], \[9, \[0, 3\], \[1, 5\], \[3, 6\]\], \[9, \[0, 4\], \[0, 5\], \[3, 6\]\], \[9, \[0, 4\], \[1, 5\], \[3, 6\]\], \[9, \[0, 4\], \[2, 5\], \[3, 6\]\], \[9, \[2, 5\], \[0, 5\], \[0, 2\]\], \[9, \[2, 6\], \[0, 5\], \[0, 2\]\], \[9, \[2, 6\], \[0, 5\], \[0, 3\]\], \[9, \[2, 6\], \[1, 5\], \[0, 3\]\], \[10, \[0, 3\], \[0, 6\], \[3, 5\]\], \[10, \[0, 3\], \[0, 6\], \[3, 6\]\], \[10, \[0, 3\], \[0, 6\], \[4, 6\]\], \[10, \[0, 3\], \[1, 6\], \[3, 5\]\], \[10, \[0, 3\], \[1, 6\], \[3, 6\]\], \[10, \[0, 3\], \[1, 6\], \[4, 6\]\], \[10, \[0, 4\], \[0, 6\], \[3, 6\]\], \[10, \[0, 4\], \[0, 6\], \[4, 6\]\], \[10, \[0, 4\], \[1, 6\], \[3, 6\]\], \[10, \[0, 4\], \[1, 6\], \[4, 6\]\], \[10, \[0, 4\], \[2, 6\], \[3, 6\]\], \[10, \[0, 4\], \[2, 6\], \[4, 6\]\], \[10, \[1, 4\], \[0, 6\], \[4, 6\]\], \[10, \[1, 4\], \[1, 6\], \[4, 6\]\], \[10, \[1, 4\], \[2, 6\], \[4, 6\]\], \[10, \[2, 5\], \[0, 6\], \[0, 2\]\], \[10, \[2, 6\], \[0, 6\], \[0, 2\]\], \[10, \[2, 6\], \[0, 6\], \[0, 3\]\], \[10, \[2, 6\], \[1, 6\], \[0, 3\]\], \[10, \[3, 6\], \[0, 6\], \[0, 2\]\], \[10, \[3, 6\], \[0, 6\], \[0, 3\]\], \[10, \[3, 6\], \[0, 6\], \[1, 3\]\], \[10, \[3, 6\], \[1, 6\], \[0, 3\]\], \[10, \[3, 6\], \[1, 6\], \[1, 3\]\]\], 35)

### check 1 holds(?A14)

- check 1 holds(9)

### md:compare(ge, 9, md:native(`add(add(3, 4), 2)`, \[3, 4, 2\]))

Yes.

### md:eval(md:native(`add(add(3, 4), 2)`, \[3, 4, 2\]), ?B14)

- md:eval(md:native(`add(add(3, 4), 2)`, \[3, 4, 2\]), 9)

### md:all\_native(\[3, 4, 2\])

Yes.

### md:all\_native(\[2\])

Yes.

### check 1 fails(?C14)

No answers.

### check 1 holds(9)

Yes.

### check 2 holds(?D14, ?E14, ?F14, ?G14, ?H14, ?I14, ?J14)

- check 2 holds(9, 0, 3, 0, 5, 3, 5)
- check 2 holds(9, 0, 3, 0, 5, 3, 6)
- check 2 holds(9, 0, 3, 1, 5, 3, 5)
- check 2 holds(9, 0, 3, 1, 5, 3, 6)
- check 2 holds(9, 0, 4, 0, 5, 3, 6)
- check 2 holds(9, 0, 4, 1, 5, 3, 6)
- check 2 holds(9, 0, 4, 2, 5, 3, 6)
- check 2 holds(9, 2, 5, 0, 5, 0, 2)
- check 2 holds(9, 2, 6, 0, 5, 0, 2)
- check 2 holds(9, 2, 6, 0, 5, 0, 3)
- check 2 holds(9, 2, 6, 1, 5, 0, 3)

### optimal(?K14, \[?L14, ?M14\], \[?N14, ?O14\], \[?P14, ?Q14\])

- optimal(9, \[0, 3\], \[0, 5\], \[3, 5\])
- optimal(9, \[0, 3\], \[0, 5\], \[3, 6\])
- optimal(9, \[0, 3\], \[1, 5\], \[3, 5\])
- optimal(9, \[0, 3\], \[1, 5\], \[3, 6\])
- optimal(9, \[0, 4\], \[0, 5\], \[3, 6\])
- optimal(9, \[0, 4\], \[1, 5\], \[3, 6\])
- optimal(9, \[0, 4\], \[2, 5\], \[3, 6\])
- optimal(9, \[2, 5\], \[0, 5\], \[0, 2\])
- optimal(9, \[2, 6\], \[0, 5\], \[0, 2\])
- optimal(9, \[2, 6\], \[0, 5\], \[0, 3\])
- optimal(9, \[2, 6\], \[1, 5\], \[0, 3\])

### md:compare(le, md:native(`mul(sub(sub(5, 0), 3), sub(sub(0, 5), 4))`, \[5, 0\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(5, 0), 3), sub(sub(0, 5), 4))`, \[5, 0\]), ?R14)

- md:eval(md:native(`mul(sub(sub(5, 0), 3), sub(sub(0, 5), 4))`, \[5, 0\]), -18)

### md:all\_native(\[5, 0\])

Yes.

### md:order(-18, 0, ?S14)

- md:order(-18, 0, "\<")

### md:srl\_compare(-18, 0, ?T14)

- md:srl\_compare(-18, 0, "\<")

### md:compare(le, md:native(`mul(sub(sub(3, 0), 3), sub(sub(0, 3), 2))`, \[3, 0\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(3, 0), 3), sub(sub(0, 3), 2))`, \[3, 0\]), ?U14)

- md:eval(md:native(`mul(sub(sub(3, 0), 3), sub(sub(0, 3), 2))`, \[3, 0\]), 0)

### md:all\_native(\[3, 0\])

Yes.

### md:order(0, 0, ?V14)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?W14)

- md:srl\_compare(0, 0, "=")

### md:compare(le, md:native(`mul(sub(sub(3, 5), 4), sub(sub(5, 3), 2))`, \[3, 5\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(3, 5), 4), sub(sub(5, 3), 2))`, \[3, 5\]), ?X14)

- md:eval(md:native(`mul(sub(sub(3, 5), 4), sub(sub(5, 3), 2))`, \[3, 5\]), 0)

### md:all\_native(\[3, 5\])

Yes.

### md:compare(le, md:native(`mul(sub(sub(0, 3), 2), sub(sub(3, 0), 2))`, \[0, 3\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(0, 3), 2), sub(sub(3, 0), 2))`, \[0, 3\]), ?Y14)

- md:eval(md:native(`mul(sub(sub(0, 3), 2), sub(sub(3, 0), 2))`, \[0, 3\]), -5)

### md:order(-5, 0, ?Z14)

- md:order(-5, 0, "\<")

### md:srl\_compare(-5, 0, ?A15)

- md:srl\_compare(-5, 0, "\<")

### md:compare(le, md:native(`mul(sub(sub(5, 3), 2), sub(sub(3, 5), 3))`, \[5, 3\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(5, 3), 2), sub(sub(3, 5), 3))`, \[5, 3\]), ?B15)

- md:eval(md:native(`mul(sub(sub(5, 3), 2), sub(sub(3, 5), 3))`, \[5, 3\]), 0)

### md:compare(le, md:native(`mul(sub(sub(5, 0), 2), sub(sub(0, 5), 3))`, \[5, 0\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(5, 0), 2), sub(sub(0, 5), 3))`, \[5, 0\]), ?C15)

- md:eval(md:native(`mul(sub(sub(5, 0), 2), sub(sub(0, 5), 3))`, \[5, 0\]), -24)

### md:order(-24, 0, ?D15)

- md:order(-24, 0, "\<")

### md:srl\_compare(-24, 0, ?E15)

- md:srl\_compare(-24, 0, "\<")

### md:compare(le, md:native(`mul(sub(sub(6, 3), 2), sub(sub(3, 6), 3))`, \[6, 3\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(6, 3), 2), sub(sub(3, 6), 3))`, \[6, 3\]), ?F15)

- md:eval(md:native(`mul(sub(sub(6, 3), 2), sub(sub(3, 6), 3))`, \[6, 3\]), -6)

### md:order(-6, 0, ?G15)

- md:order(-6, 0, "\<")

### md:srl\_compare(-6, 0, ?H15)

- md:srl\_compare(-6, 0, "\<")

### md:compare(le, md:native(`mul(sub(sub(6, 0), 2), sub(sub(0, 6), 3))`, \[6, 0\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(6, 0), 2), sub(sub(0, 6), 3))`, \[6, 0\]), ?I15)

- md:eval(md:native(`mul(sub(sub(6, 0), 2), sub(sub(0, 6), 3))`, \[6, 0\]), -36)

### md:all\_native(\[6, 0\])

Yes.

### md:order(-36, 0, ?J15)

- md:order(-36, 0, "\<")

### md:srl\_compare(-36, 0, ?K15)

- md:srl\_compare(-36, 0, "\<")

### md:compare(le, md:native(`mul(sub(sub(1, 3), 2), sub(sub(3, 1), 2))`, \[1, 3\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(1, 3), 2), sub(sub(3, 1), 2))`, \[1, 3\]), ?L15)

- md:eval(md:native(`mul(sub(sub(1, 3), 2), sub(sub(3, 1), 2))`, \[1, 3\]), 0)

### md:compare(le, md:native(`mul(sub(sub(5, 1), 2), sub(sub(1, 5), 3))`, \[5, 1\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(5, 1), 2), sub(sub(1, 5), 3))`, \[5, 1\]), ?M15)

- md:eval(md:native(`mul(sub(sub(5, 1), 2), sub(sub(1, 5), 3))`, \[5, 1\]), -14)

### md:all\_native(\[5, 1\])

Yes.

### md:order(-14, 0, ?N15)

- md:order(-14, 0, "\<")

### md:srl\_compare(-14, 0, ?O15)

- md:srl\_compare(-14, 0, "\<")

### md:compare(le, md:native(`mul(sub(sub(6, 1), 2), sub(sub(1, 6), 3))`, \[6, 1\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(6, 1), 2), sub(sub(1, 6), 3))`, \[6, 1\]), ?P15)

- md:eval(md:native(`mul(sub(sub(6, 1), 2), sub(sub(1, 6), 3))`, \[6, 1\]), -24)

### md:all\_native(\[6, 1\])

Yes.

### md:compare(le, md:native(`mul(sub(sub(0, 4), 2), sub(sub(4, 0), 2))`, \[0, 4\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(0, 4), 2), sub(sub(4, 0), 2))`, \[0, 4\]), ?Q15)

- md:eval(md:native(`mul(sub(sub(0, 4), 2), sub(sub(4, 0), 2))`, \[0, 4\]), -12)

### md:all\_native(\[0, 4\])

Yes.

### md:order(-12, 0, ?R15)

- md:order(-12, 0, "\<")

### md:srl\_compare(-12, 0, ?S15)

- md:srl\_compare(-12, 0, "\<")

### md:compare(le, md:native(`mul(sub(sub(6, 4), 2), sub(sub(4, 6), 3))`, \[6, 4\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(6, 4), 2), sub(sub(4, 6), 3))`, \[6, 4\]), ?T15)

- md:eval(md:native(`mul(sub(sub(6, 4), 2), sub(sub(4, 6), 3))`, \[6, 4\]), 0)

### md:compare(le, md:native(`mul(sub(sub(1, 4), 2), sub(sub(4, 1), 2))`, \[1, 4\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(1, 4), 2), sub(sub(4, 1), 2))`, \[1, 4\]), ?U15)

- md:eval(md:native(`mul(sub(sub(1, 4), 2), sub(sub(4, 1), 2))`, \[1, 4\]), -5)

### md:all\_native(\[1, 4\])

Yes.

### md:compare(le, md:native(`mul(sub(sub(2, 4), 2), sub(sub(4, 2), 2))`, \[2, 4\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(2, 4), 2), sub(sub(4, 2), 2))`, \[2, 4\]), ?V15)

- md:eval(md:native(`mul(sub(sub(2, 4), 2), sub(sub(4, 2), 2))`, \[2, 4\]), 0)

### md:compare(le, md:native(`mul(sub(sub(6, 2), 2), sub(sub(2, 6), 3))`, \[6, 2\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(6, 2), 2), sub(sub(2, 6), 3))`, \[6, 2\]), ?W15)

- md:eval(md:native(`mul(sub(sub(6, 2), 2), sub(sub(2, 6), 3))`, \[6, 2\]), -14)

### md:compare(le, md:native(`mul(sub(sub(5, 2), 3), sub(sub(2, 5), 4))`, \[5, 2\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(5, 2), 3), sub(sub(2, 5), 4))`, \[5, 2\]), ?X15)

- md:eval(md:native(`mul(sub(sub(5, 2), 3), sub(sub(2, 5), 4))`, \[5, 2\]), 0)

### md:compare(le, md:native(`mul(sub(sub(0, 2), 3), sub(sub(2, 0), 2))`, \[0, 2\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(0, 2), 3), sub(sub(2, 0), 2))`, \[0, 2\]), ?Y15)

- md:eval(md:native(`mul(sub(sub(0, 2), 3), sub(sub(2, 0), 2))`, \[0, 2\]), 0)

### md:compare(le, md:native(`mul(sub(sub(0, 5), 4), sub(sub(5, 0), 2))`, \[0, 5\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(0, 5), 4), sub(sub(5, 0), 2))`, \[0, 5\]), ?Z15)

- md:eval(md:native(`mul(sub(sub(0, 5), 4), sub(sub(5, 0), 2))`, \[0, 5\]), -27)

### md:all\_native(\[0, 5\])

Yes.

### md:order(-27, 0, ?A16)

- md:order(-27, 0, "\<")

### md:srl\_compare(-27, 0, ?B16)

- md:srl\_compare(-27, 0, "\<")

### md:compare(le, md:native(`mul(sub(sub(0, 5), 2), sub(sub(5, 0), 2))`, \[0, 5\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(0, 5), 2), sub(sub(5, 0), 2))`, \[0, 5\]), ?C16)

- md:eval(md:native(`mul(sub(sub(0, 5), 2), sub(sub(5, 0), 2))`, \[0, 5\]), -21)

### md:order(-21, 0, ?D16)

- md:order(-21, 0, "\<")

### md:srl\_compare(-21, 0, ?E16)

- md:srl\_compare(-21, 0, "\<")

### md:compare(le, md:native(`mul(sub(sub(2, 5), 2), sub(sub(5, 2), 3))`, \[2, 5\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(2, 5), 2), sub(sub(5, 2), 3))`, \[2, 5\]), ?F16)

- md:eval(md:native(`mul(sub(sub(2, 5), 2), sub(sub(5, 2), 3))`, \[2, 5\]), 0)

### md:all\_native(\[2, 5\])

Yes.

### md:compare(le, md:native(`mul(sub(sub(2, 0), 2), sub(sub(0, 2), 3))`, \[2, 0\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(2, 0), 2), sub(sub(0, 2), 3))`, \[2, 0\]), ?G16)

- md:eval(md:native(`mul(sub(sub(2, 0), 2), sub(sub(0, 2), 3))`, \[2, 0\]), 0)

### md:all\_native(\[2, 0\])

Yes.

### md:compare(le, md:native(`mul(sub(sub(0, 6), 2), sub(sub(6, 0), 2))`, \[0, 6\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(0, 6), 2), sub(sub(6, 0), 2))`, \[0, 6\]), ?H16)

- md:eval(md:native(`mul(sub(sub(0, 6), 2), sub(sub(6, 0), 2))`, \[0, 6\]), -32)

### md:all\_native(\[0, 6\])

Yes.

### md:order(-32, 0, ?I16)

- md:order(-32, 0, "\<")

### md:srl\_compare(-32, 0, ?J16)

- md:srl\_compare(-32, 0, "\<")

### md:compare(le, md:native(`mul(sub(sub(2, 6), 2), sub(sub(6, 2), 3))`, \[2, 6\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(2, 6), 2), sub(sub(6, 2), 3))`, \[2, 6\]), ?K16)

- md:eval(md:native(`mul(sub(sub(2, 6), 2), sub(sub(6, 2), 3))`, \[2, 6\]), -6)

### md:all\_native(\[2, 6\])

Yes.

### md:compare(le, md:native(`mul(sub(sub(3, 6), 2), sub(sub(6, 3), 3))`, \[3, 6\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(3, 6), 2), sub(sub(6, 3), 3))`, \[3, 6\]), ?L16)

- md:eval(md:native(`mul(sub(sub(3, 6), 2), sub(sub(6, 3), 3))`, \[3, 6\]), 0)

### md:all\_native(\[3, 6\])

Yes.

### md:compare(le, md:native(`mul(sub(sub(3, 0), 2), sub(sub(0, 3), 3))`, \[3, 0\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(3, 0), 2), sub(sub(0, 3), 3))`, \[3, 0\]), ?M16)

- md:eval(md:native(`mul(sub(sub(3, 0), 2), sub(sub(0, 3), 3))`, \[3, 0\]), -6)

### md:compare(le, md:native(`mul(sub(sub(1, 6), 2), sub(sub(6, 1), 2))`, \[1, 6\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(1, 6), 2), sub(sub(6, 1), 2))`, \[1, 6\]), ?N16)

- md:eval(md:native(`mul(sub(sub(1, 6), 2), sub(sub(6, 1), 2))`, \[1, 6\]), -21)

### md:all\_native(\[1, 6\])

Yes.

### md:compare(le, md:native(`mul(sub(sub(3, 1), 2), sub(sub(1, 3), 3))`, \[3, 1\]), 0)

Yes.

### md:eval(md:native(`mul(sub(sub(3, 1), 2), sub(sub(1, 3), 3))`, \[3, 1\]), ?O16)

- md:eval(md:native(`mul(sub(sub(3, 1), 2), sub(sub(1, 3), 3))`, \[3, 1\]), 0)

### md:all\_native(\[3, 1\])

Yes.

### check 2 fails(?P16, ?Q16, ?R16, ?S16, ?T16, ?U16, ?V16)

No answers.

### check 2 holds(9, 0, 3, 0, 5, 3, 5)

Yes.

### check 2 holds(9, 0, 3, 0, 5, 3, 6)

Yes.

### check 2 holds(9, 0, 3, 1, 5, 3, 5)

Yes.

### check 2 holds(9, 0, 3, 1, 5, 3, 6)

Yes.

### check 2 holds(9, 0, 4, 0, 5, 3, 6)

Yes.

### check 2 holds(9, 0, 4, 1, 5, 3, 6)

Yes.

### check 2 holds(9, 0, 4, 2, 5, 3, 6)

Yes.

### check 2 holds(9, 2, 5, 0, 5, 0, 2)

Yes.

### check 2 holds(9, 2, 6, 0, 5, 0, 2)

Yes.

### check 2 holds(9, 2, 6, 0, 5, 0, 3)

Yes.

### check 2 holds(9, 2, 6, 1, 5, 0, 3)

Yes.

### best(9)

Yes.

### optimal(10, \[0, 3\], \[0, 6\], \[3, 5\])

No.

### optimal(9, \[0, 3\], \[0, 5\], \[3, 5\])

Yes.

### md:furthest(min, \[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10\], 9, 9)

Yes.

### md:furthest(min, \[10, 10\], 9, 9)

Yes.

### md:furthest(min, \[10\], 9, 9)

Yes.

### md:furthest(min, "\[\]", 9, 9)

Yes.
