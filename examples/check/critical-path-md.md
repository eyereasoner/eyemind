# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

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

## Check results

- [x] plan(?task, ?start, ?finish): holds for 11 answers, shares the rules of plan and before
- [x] release(?end): holds for 1 answer, shares the rules of release, plan and before

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
