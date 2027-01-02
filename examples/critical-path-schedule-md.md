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
