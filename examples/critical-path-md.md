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
