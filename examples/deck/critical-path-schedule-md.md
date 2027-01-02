# Which tasks determine the launch date? in Logic Markdown

*Walk back from the launch, always to the task that kept the next one waiting.*

[critical-path-schedule-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/critical-path-schedule-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/critical-path-schedule-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/critical-path-schedule-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/critical-path-schedule-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=critical-path-schedule-md)

## The question

A software launch has eleven tasks. Each takes a known time, and some must
wait until others are finished: the backend, for example, needs both the API
design and the database. Tasks that do not wait on each other can run at the
same time; the model assumes enough people and equipment for that. Time units
are arbitrary, and no task waits on itself, directly or through others.

The *critical path* is the chain of tasks where any delay would delay the
launch.

**When can the launch finish, and which tasks determine that time?**

## Intuitive answer

On day 23. A task can start when the slowest task before it is done, so the longest chain sets the date. It runs from
the requirements over the database, the backend and the integration to the launch. One day late there is one day late
for all. The other tasks, such as the frontend, have some slack.

## Historical background

Kelley and Walker's 1959 critical-path paper put task precedence and duration
into a project scheduling model. The same representation works for a software
launch. This example follows all critical predecessors, which matters when
there is a tie for what fixes the finishing date.
[Kelley and Walker, Critical-Path Planning and Scheduling](https://doi.org/10.1145/1460299.1460318)

## What we tell eyemind

The rule `kept` finds the task that ended at the very moment when the next one could start. From the launch, `critical` follows that back.

```markdown
<!-- The same launch of eleven tasks, now as a walk back in time. Shows a schedule from the longest chains, and recursion that
     follows from each task what it waited for. -->

# What kept the launch waiting?

Ask the launch: what did you wait for? Then ask that task the same. **Keep asking** until nothing is left.

## Facts

- task(requirements, 2)
- task(architecture, 3)
- task(api, 2)
- task(database, 4)
- task(backend, 6)
- task(frontend, 5)
- task(authentication, 3)
- task(integration, 4)
- task("security review", 3)
- task("load test", 2)
- task(launch, 1)

The first one waits for the second one.

- after(architecture, requirements)
- after(api, requirements)
- after(database, architecture)
- after(backend, api)
- after(backend, database)
- after(frontend, api)
- after(authentication, architecture)
- after(integration, backend)
- after(integration, frontend)
- after(integration, authentication)
- after("security review", integration)
- after("load test", integration)
- after(launch, "security review")
- after(launch, "load test")

- last(launch)

## Rules

Follow every chain of tasks from the start and add up the days.

### done(0, ?task, ?days) if

- task(?task, ?days)

### done(?next, ?task, ?total) if

- done(?n, ?first, ?sum)
- after(?task, ?first)
- task(?task, ?days)
- ?next = ?n + 1
- ?next <= 11
- ?total = ?sum + ?days

A task is finished when its slowest chain is.

### schedule(?task, ?start, ?finish) if

- task(?task, ?days)
- ?finish = max(?sum for done(?n, ?task, ?sum))
- ?start = ?finish - ?days

### finish(?end) if

- last(?task)
- schedule(?task, ?start, ?end)

The first one ended exactly when the second one started.

### kept(?task, ?first) if

- after(?task, ?first)
- schedule(?first, ?start, ?moment)
- schedule(?task, ?moment, ?finish)

### critical(?task) if

- last(?task)

### critical(?first) if

- critical(?task)
- kept(?task, ?first)

## Questions

- schedule(?task, ?start, ?finish)
- finish(?end)
- critical(?task)

## Checks

Whoever starts later than day 0 was kept waiting by someone.

### schedule(?task, ?start, ?finish) only if

- count(kept(?task, ?first)) >= min(?start, 1)

The critical tasks together fill all the days.

### finish(?end) only if

- ?end = sum(?days for critical(?task), task(?task, ?days))

## Expectations

- [x] finish(23)
- [x] schedule(backend, 9, 15)
- [x] critical(requirements)
- [ ] critical("load test")
```

## What eyemind concludes

```text
### schedule(?task, ?start, ?finish)

- schedule(api, 2, 4)
- schedule(architecture, 2, 5)
- schedule(authentication, 5, 8)
- schedule(backend, 9, 15)
- schedule(database, 5, 9)
- schedule(frontend, 4, 9)
- schedule(integration, 15, 19)
- schedule(launch, 22, 23)
- schedule(load test, 19, 21)
- schedule(requirements, 0, 2)
- schedule(security review, 19, 22)

### finish(?end)

- finish(23)

### critical(?task)

- critical(architecture)
- critical(backend)
- critical(database)
- critical(integration)
- critical(launch)
- critical(requirements)
- critical(security review)
```

The launch is on day 23. It waited for the security review, that one for the integration, and so on, back to the requirements.

## What the proof establishes

The verdict is **checked**. Each critical task points to the one that it kept waiting, so the proof is the chain itself.

## Try it

```sh
node bin/eyemind.js examples/critical-path-schedule-md.md
node bin/eyemind.js --prove-and-check --to md examples/critical-path-schedule-md.md
```

Change the days of `"load test"` to 3 and remove the expectations. Both tests now keep the launch waiting, and both are critical. The second check reports a mistake, as they run at the same time.
