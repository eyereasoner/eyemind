# Job shop scheduling

*Generate and test over start times finds the minimum makespan of three jobs on two machines.*

[job-shop-scheduling-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/job-shop-scheduling-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/job-shop-scheduling-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/job-shop-scheduling-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/job-shop-scheduling-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=job-shop-scheduling-pl)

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

A tabled `between/3` generates the start times, and two clauses say when
two operations on one machine do not overlap:

```prolog
nonoverlap(_starta, Enda, Startb, _endb) :- (Enda =< Startb).
nonoverlap(Starta, _enda, _startb, Endb) :- (Endb =< Starta).
```

`feasible_schedule/2` picks the six start times, keeps each job's order and
each machine's operations apart, and returns the schedule as a list of
`op(Name, Start, End)` terms with its makespan. `best_schedule/2` takes the
smallest makespan with `aggregate_all(min(Time), ...)` and returns the
schedules that reach it.

## What eyemind concludes

```text
job_shop_answer(best_makespan, 9).
job_shop_answer(feasible_schedule_count, 35).
```

The output also lists the 11 best schedules; in each, job 2's milling ends
at 9. One of them:

```text
        op(j1_mill, 0, 3),
        op(j1_lathe, 3, 5),
        op(j2_lathe, 0, 2),
        op(j2_mill, 5, 9),
        op(j3_mill, 3, 5),
        op(j3_lathe, 5, 8)
```

The goal checks confirm the makespan of 9, the 35 feasible schedules, the 11
best ones, and that no schedule finishes at 8. The minimum holds within the
start times tried.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['best_makespan', 9])
```

## What the proof establishes

The saved proof is **checked**: the minimum and the counts rest on the
complete listing of feasible schedules, and each schedule replays its
firing, recomputing the end times and comparisons.

## Try it

```sh
node bin/eyemind.js examples/job-shop-scheduling-pl.pl
node bin/eyemind.js --proof examples/job-shop-scheduling-pl.pl
node bin/eyemind.js --check-proof examples/proof/job-shop-scheduling-pl.jsonld examples/job-shop-scheduling-pl.pl
```
