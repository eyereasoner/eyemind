# Job shop scheduling in Logic Markdown

*Three jobs share two machines, and no plan is ready before hour nine.*

[job-shop-scheduling-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/job-shop-scheduling-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/job-shop-scheduling-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/job-shop-scheduling-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/job-shop-scheduling-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=job-shop-scheduling-md)

## The question

Three jobs each need a mill and a lathe. Job 1 mills for 3 then turns for 2,
job 2 turns for 2 then mills for 4, and job 3 mills for 2 then turns for 3.
A machine handles one operation at a time, and an operation may start the
moment another ends. With start times from 0 to 6, what is the earliest
time all jobs can be finished, and which schedules reach it?

## Intuitive answer

At time 9, and 11 schedules reach it. The mill alone has 3 + 4 + 2 = 9 hours of work, so it can never be earlier. And
it can be done in 9 if the mill never stands still. So look for the busiest machine: that one sets the pace, and the
other work is fitted around it.

## Historical background

In the job-shop problem each job is a sequence of operations, each needing a
given machine, and the makespan is the total length of the schedule. S. M.
Johnson's rule gives an optimal order for two machines when all jobs visit
them in the same order, Graham introduced list scheduling in 1966, and Garey
proved the problem NP-complete for more than two machines. This example
stays small enough to try every start time from 0 to 6 and keep the shortest
schedules.
[Job-shop scheduling, Wikipedia](https://en.wikipedia.org/wiki/Job-shop_scheduling)

## What we tell eyemind

A plan gives each job two starting hours. The rule `clash` says when two jobs want one machine at the same time, and `schedule` takes three plans that fit.

```markdown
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
```

## What eyemind concludes

```text
### best(?ready)

- best(9)

### optimal(?ready, ?one, ?two, ?three)

- optimal(9, (0, 3), (0, 5), (3, 5))
- optimal(9, (0, 3), (0, 5), (3, 6))
- optimal(9, (0, 3), (1, 5), (3, 5))
- optimal(9, (0, 3), (1, 5), (3, 6))
- optimal(9, (0, 4), (0, 5), (3, 6))
- optimal(9, (0, 4), (1, 5), (3, 6))
- optimal(9, (0, 4), (2, 5), (3, 6))
- optimal(9, (2, 5), (0, 5), (0, 2))
- optimal(9, (2, 6), (0, 5), (0, 2))
- optimal(9, (2, 6), (0, 5), (0, 3))
- optimal(9, (2, 6), (1, 5), (0, 3))

### plans(?number)

- plans(35)
```

Everything can be ready at hour 9. The answers list all plans that reach it, with the two starting hours of each job.

## What the proof establishes

The verdict is **checked**. The checker confirms the complete list of plans, so none is ready sooner. You can see it too: the mill alone has nine hours of work.

## Try it

```sh
node bin/eyemind.js examples/job-shop-scheduling-md.md
node bin/eyemind.js --prove-and-check --to md examples/job-shop-scheduling-md.md
```

Give job 2 only 3 hours on the mill, and remove the expectations and the last check. The mill then has eight hours of work, and everything is ready at hour 8.
