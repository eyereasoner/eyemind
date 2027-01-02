# A release's critical path in Logic Markdown

*Find how many days each task of a release can slip before the launch does.*

[critical-path-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/critical-path-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/critical-path-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/critical-path-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/critical-path-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=critical-path-md)

## The question

A release has eleven tasks, each with a duration and the tasks that must
finish before it starts. When does each task start and finish, how long
does the release take, and which tasks would delay it if they slipped?

## Intuitive answer

The release takes 23 days, and seven tasks leave no room for delay. A task can start when the slowest task before it
is done. So the longest chain decides the date. Tasks on that chain are critical: one day late there is one day late
for all. The others have some slack.

## Historical background

James E. Kelley Jr. and Morgan R. Walker presented critical-path planning
and scheduling in 1959 as a tool for coordinating work on industrial
projects. The method separates the durations of tasks from the constraints
on their order. Here both are facts on a page, and the schedule follows from
them by rules.
[Kelley and Walker, Critical-Path Planning and Scheduling](https://doi.org/10.1145/1460299.1460318)

## What we tell eyemind

A task starts when the longest chain before it is done. Then look at the longest chain from there to the end. What is left of the 23 days is the slack.

```markdown
<!-- Eleven tasks of a software release, with days and with what must come first. Shows counted recursion over chains of tasks,
     the longest chain before and after each task, and the slack between them. -->

# Which tasks may not be late?

Some tasks have **room to move**. For others, one day late is one day late for everyone.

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

## Rules

Every chain of tasks before a task, with its days.

### before(0, ?task, 0) if

- task(?task, ?days)

### before(?next, ?task, ?total) if

- before(?n, ?first, ?sum)
- after(?task, ?first)
- task(?first, ?days)
- ?next = ?n + 1
- ?next <= 11
- ?total = ?sum + ?days

And every chain that starts with the task, until the end.

### onward(0, ?task, ?days) if

- task(?task, ?days)

### onward(?next, ?task, ?total) if

- onward(?n, ?later, ?sum)
- after(?later, ?task)
- task(?task, ?days)
- ?next = ?n + 1
- ?next <= 11
- ?total = ?sum + ?days

The longest chain counts.

### plan(?task, ?start, ?finish) if

- task(?task, ?days)
- ?start = max(?sum for before(?n, ?task, ?sum))
- ?finish = ?start + ?days

### release(?end) if

- ?end = max(?finish for plan(?task, ?start, ?finish))

### slack(?task, ?room) if

- release(?end)
- plan(?task, ?start, ?finish)
- ?longest = max(?sum for onward(?n, ?task, ?sum))
- ?room = ?end - ?start - ?longest

### critical(?task) if

- slack(?task, 0)

For the check: two tasks that should wait, but do not.

### overlap(?task, ?first) if

- after(?task, ?first)
- plan(?task, ?start, ?finish)
- plan(?first, ?other, ?end)
- ?start < ?end

## Questions

- plan(?task, ?start, ?finish)
- release(?end)
- critical(?task)
- slack(?task, ?room)

## Checks

Nothing starts before what it waits for.

### plan(?task, ?start, ?finish) only if

- count(overlap(?task, ?first)) = 0
- ?start >= 0

The critical tasks fill the whole time, one after the other.

### release(?end) only if

- ?end = sum(?days for critical(?task), task(?task, ?days))

## Expectations

- [x] release(23)
- [x] critical(backend)
- [x] slack(frontend, 6)
- [x] slack("load test", 1)
- [ ] critical(frontend)
```

## What eyemind concludes

```text
### plan(?task, ?start, ?finish)

- plan(api, 2, 4)
- plan(architecture, 2, 5)
- plan(authentication, 5, 8)
- plan(backend, 9, 15)
- plan(database, 5, 9)
- plan(frontend, 4, 9)
- plan(integration, 15, 19)
- plan(launch, 22, 23)
- plan(load test, 19, 21)
- plan(requirements, 0, 2)
- plan(security review, 19, 22)

### release(?end)

- release(23)

### critical(?task)

- critical(architecture)
- critical(backend)
- critical(database)
- critical(integration)
- critical(launch)
- critical(requirements)
- critical(security review)

### slack(?task, ?room)

- slack(api, 5)
- slack(architecture, 0)
- slack(authentication, 7)
- slack(backend, 0)
- slack(database, 0)
- slack(frontend, 6)
- slack(integration, 0)
- slack(launch, 0)
- slack(load test, 1)
- slack(requirements, 0)
- slack(security review, 0)
```

Seven tasks have a slack of 0. The load test may take one day more, the frontend six and authentication seven.

## What the proof establishes

The verdict is **checked**. The checker confirms that each list of chains is complete, so a maximum misses nothing.

## Try it

```sh
node bin/eyemind.js examples/critical-path-md.md
node bin/eyemind.js --prove-and-check --to md examples/critical-path-md.md
```

Change the days of `frontend` to 11 and remove the expectations. The release still takes 23 days, but now the frontend is critical too, and so is the API. The second check then reports a mistake, because there are two critical chains next to each other.
