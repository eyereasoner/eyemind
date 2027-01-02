<!-- Three jobs need a mill and a lathe, each in its own order, and a machine does one thing at a time. Shows
     a search over start times, rules for what must not overlap, and `min` for the best plan. -->

# When is everything ready?

Jobs 1 and 3 go to the mill and then to the lathe. Job 2 goes the other way round.

## Facts

Hours on the first and on the second machine.

- job(1, mill, 3, lathe, 2)
- job(2, lathe, 2, mill, 4)
- job(3, mill, 2, lathe, 3)

Work can start at each of these hours.

- hour(0)
- hour(1)
- hour(2)
- hour(3)
- hour(4)
- hour(5)
- hour(6)

## Rules

A job starts on its second machine when it has left the first one.

### plan(?job, ?first, ?second, ?ready) if

- job(?job, ?a, ?hoursA, ?b, ?hoursB)
- hour(?first)
- hour(?second)
- ?first + ?hoursA <= ?second
- ?ready = ?second + ?hoursB

When does a planned job keep a machine busy?

### busy(?job, ?first, ?second, ?a, ?first, ?end) if

- plan(?job, ?first, ?second, ?ready)
- job(?job, ?a, ?hoursA, ?b, ?hoursB)
- ?end = ?first + ?hoursA

### busy(?job, ?first, ?second, ?b, ?second, ?ready) if

- plan(?job, ?first, ?second, ?ready)
- job(?job, ?a, ?hoursA, ?b, ?hoursB)

### clash(?j, ?a, ?b, ?k, ?c, ?d) if

- busy(?j, ?a, ?b, ?machine, ?from, ?until)
- busy(?k, ?c, ?d, ?machine, ?start, ?end)
- ?j < ?k
- ?from < ?end
- ?start < ?until

### fits(?j, ?a, ?b, ?k, ?c, ?d) if

- plan(?j, ?a, ?b, ?r)
- plan(?k, ?c, ?d, ?s)
- ?j < ?k
- not clash(?j, ?a, ?b, ?k, ?c, ?d)

### schedule(?ready, (?a, ?b), (?c, ?d), (?e, ?f)) if

- fits(1, ?a, ?b, 2, ?c, ?d)
- fits(1, ?a, ?b, 3, ?e, ?f)
- fits(2, ?c, ?d, 3, ?e, ?f)
- plan(1, ?a, ?b, ?r)
- plan(2, ?c, ?d, ?s)
- plan(3, ?e, ?f, ?t)
- ?ready = max(?r, max(?s, ?t))

### best(?ready) if

- ?ready = min(?time for schedule(?time, ?one, ?two, ?three))

### optimal(?ready, ?one, ?two, ?three) if

- best(?ready)
- schedule(?ready, ?one, ?two, ?three)

### plans(?number) if

- ?number = count(schedule(?ready, ?one, ?two, ?three))

## Questions

- best(?ready)
- optimal(?ready, ?one, ?two, ?three)
- plans(?number)

## Checks

The mill has nine hours of work, so nobody can be ready before.

### best(?ready) only if

- job(1, mill, ?a, ?m, ?x)
- job(2, ?n, ?y, mill, ?b)
- job(3, mill, ?c, ?o, ?z)
- ?ready >= ?a + ?b + ?c

The mill does one job at a time, and so does the lathe.

### optimal(?ready, (?a, ?b), (?c, ?d), (?e, ?f)) only if

- hour(?a)
- (?d - ?a - 3) * (?a - ?d - 4) <= 0
- (?e - ?a - 3) * (?a - ?e - 2) <= 0
- (?e - ?d - 4) * (?d - ?e - 2) <= 0
- (?c - ?b - 2) * (?b - ?c - 2) <= 0
- (?f - ?b - 2) * (?b - ?f - 3) <= 0
- (?f - ?c - 2) * (?c - ?f - 3) <= 0

## Expectations

- [x] best(9)
- [ ] optimal(10, (0, 3), (0, 6), (3, 5))
- [x] optimal(9, (0, 3), (0, 5), (3, 5))
