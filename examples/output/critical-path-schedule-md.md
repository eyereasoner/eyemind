## Answers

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

## Check results

- [x] schedule(?task, ?start, ?finish): holds for 11 answers, shares the rules of schedule and done
- [x] finish(?end): holds for 1 answer, shares the rules of schedule and done
