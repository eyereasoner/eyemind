# Proof in Logic Markdown

## Answers

### plan(?task, ?start, ?finish)

- plan(requirements, 0, 2)
- plan(architecture, 2, 5)
- plan(api, 2, 4)
- plan(database, 5, 9)
- plan(backend, 9, 15)
- plan(frontend, 4, 9)
- plan(authentication, 5, 8)
- plan(integration, 15, 19)
- plan(security review, 19, 22)
- plan(load test, 19, 21)
- plan(launch, 22, 23)

### release(?end)

- release(23)

### critical(?task)

- critical(requirements)
- critical(architecture)
- critical(database)
- critical(backend)
- critical(integration)
- critical(security review)
- critical(launch)

### slack(?task, ?room)

- slack(requirements, 0)
- slack(architecture, 0)
- slack(api, 5)
- slack(database, 0)
- slack(backend, 0)
- slack(frontend, 6)
- slack(authentication, 7)
- slack(integration, 0)
- slack(security review, 0)
- slack(load test, 1)
- slack(launch, 0)

## Check results

### plan(?task, ?start, ?finish)

- [x] plan(requirements, 0, 2)
- [x] plan(architecture, 2, 5)
- [x] plan(api, 2, 4)
- [x] plan(database, 5, 9)
- [x] plan(backend, 9, 15)
- [x] plan(frontend, 4, 9)
- [x] plan(authentication, 5, 8)
- [x] plan(integration, 15, 19)
- [x] plan(security review, 19, 22)
- [x] plan(load test, 19, 21)
- [x] plan(launch, 22, 23)

### release(?end)

- [x] release(23)

## Steps

### question 1(requirements, 0, 2)

Clause 35, line 105:

?task = requirements, ?start = 0, ?finish = 2

- plan(requirements, 0, 2)

### plan(requirements, 0, 2)

Clause 30, line 73:

?task = requirements, ?days = 2, ?sum = ?A, ?n = ?B, `List0` = \[0\], ?start = 0, ?finish = 2

- task(requirements, 2)
- every ?A for before(?B, requirements, ?A), ?sum must be a number or a date: \[0\]
- 0 = max(\[0\])
- ?start must be a number
- ?days must be a number
- 2 = 0 + 2

### 0 = max(\[0\])

Clause 237:

`A` = 0, `As` = "\[\]", `V` = 0

- md:furthest(max, "\[\]", 0, 0)

### question 1(architecture, 2, 5)

Clause 35, line 105:

?task = architecture, ?start = 2, ?finish = 5

- plan(architecture, 2, 5)

### plan(architecture, 2, 5)

Clause 30, line 73:

?task = architecture, ?days = 3, ?sum = ?A, ?n = ?B, `List0` = \[0, 2\], ?start = 2, ?finish = 5

- task(architecture, 3)
- every ?A for before(?B, architecture, ?A), ?sum must be a number or a date: \[0, 2\]
- 2 = max(\[0, 2\])
- ?start must be a number
- ?days must be a number
- 5 = 2 + 3

### 2 = max(\[0, 2\])

Clause 237:

`A` = 0, `As` = \[2\], `V` = 2

- md:furthest(max, \[2\], 0, 2)

### question 1(api, 2, 4)

Clause 35, line 105:

?task = api, ?start = 2, ?finish = 4

- plan(api, 2, 4)

### plan(api, 2, 4)

Clause 30, line 73:

?task = api, ?days = 2, ?sum = ?A, ?n = ?B, `List0` = \[0, 2\], ?start = 2, ?finish = 4

- task(api, 2)
- every ?A for before(?B, api, ?A), ?sum must be a number or a date: \[0, 2\]
- 2 = max(\[0, 2\])
- ?start must be a number
- ?days must be a number
- 4 = 2 + 2

### question 1(database, 5, 9)

Clause 35, line 105:

?task = database, ?start = 5, ?finish = 9

- plan(database, 5, 9)

### plan(database, 5, 9)

Clause 30, line 73:

?task = database, ?days = 4, ?sum = ?A, ?n = ?B, `List0` = \[0, 3, 5\], ?start = 5, ?finish = 9

- task(database, 4)
- every ?A for before(?B, database, ?A), ?sum must be a number or a date: \[0, 3, 5\]
- 5 = max(\[0, 3, 5\])
- ?start must be a number
- ?days must be a number
- 9 = 5 + 4

### 5 = max(\[0, 3, 5\])

Clause 237:

`A` = 0, `As` = \[3, 5\], `V` = 5

- md:furthest(max, \[3, 5\], 0, 5)

### question 1(backend, 9, 15)

Clause 35, line 105:

?task = backend, ?start = 9, ?finish = 15

- plan(backend, 9, 15)

### plan(backend, 9, 15)

Clause 30, line 73:

?task = backend, ?days = 6, ?sum = ?A, ?n = ?B, `List0` = \[0, 2, 4, 4, 7, 9\], ?start = 9, ?finish = 15

- task(backend, 6)
- every ?A for before(?B, backend, ?A), ?sum must be a number or a date: \[0, 2, 4, 4, 7, 9\]
- 9 = max(\[0, 2, 4, 4, 7, 9\])
- ?start must be a number
- ?days must be a number
- 15 = 9 + 6

### 9 = max(\[0, 2, 4, 4, 7, 9\])

Clause 237:

`A` = 0, `As` = \[2, 4, 4, 7, 9\], `V` = 9

- md:furthest(max, \[2, 4, 4, 7, 9\], 0, 9)

### question 1(frontend, 4, 9)

Clause 35, line 105:

?task = frontend, ?start = 4, ?finish = 9

- plan(frontend, 4, 9)

### plan(frontend, 4, 9)

Clause 30, line 73:

?task = frontend, ?days = 5, ?sum = ?A, ?n = ?B, `List0` = \[0, 2, 4\], ?start = 4, ?finish = 9

- task(frontend, 5)
- every ?A for before(?B, frontend, ?A), ?sum must be a number or a date: \[0, 2, 4\]
- 4 = max(\[0, 2, 4\])
- ?start must be a number
- ?days must be a number
- 9 = 4 + 5

### 4 = max(\[0, 2, 4\])

Clause 237:

`A` = 0, `As` = \[2, 4\], `V` = 4

- md:furthest(max, \[2, 4\], 0, 4)

### question 1(authentication, 5, 8)

Clause 35, line 105:

?task = authentication, ?start = 5, ?finish = 8

- plan(authentication, 5, 8)

### plan(authentication, 5, 8)

Clause 30, line 73:

?task = authentication, ?days = 3, ?sum = ?A, ?n = ?B, `List0` = \[0, 3, 5\], ?start = 5, ?finish = 8

- task(authentication, 3)
- every ?A for before(?B, authentication, ?A), ?sum must be a number or a date: \[0, 3, 5\]
- 5 = max(\[0, 3, 5\])
- ?start must be a number
- ?days must be a number
- 8 = 5 + 3

### question 1(integration, 15, 19)

Clause 35, line 105:

?task = integration, ?start = 15, ?finish = 19

- plan(integration, 15, 19)

### plan(integration, 15, 19)

Clause 30, line 73:

?task = integration, ?days = 4, ?sum = ?A, ?n = ?B, `List0` = \[0, 3, 5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], ?start = 15, ?finish = 19

- task(integration, 4)
- every ?A for before(?B, integration, ?A), ?sum must be a number or a date: \[0, 3, 5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\]
- 15 = max(\[0, 3, 5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\])
- ?start must be a number
- ?days must be a number
- 19 = 15 + 4

### 15 = max(\[0, 3, 5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\])

Clause 237:

`A` = 0, `As` = \[3, 5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], `V` = 15

- md:furthest(max, \[3, 5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], 0, 15)

### question 1(security review, 19, 22)

Clause 35, line 105:

?task = security review, ?start = 19, ?finish = 22

- plan(security review, 19, 22)

### plan(security review, 19, 22)

Clause 30, line 73:

?task = security review, ?days = 3, ?sum = ?A, ?n = ?B, `List0` = \[0, 4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], ?start = 19, ?finish = 22

- task(security review, 3)
- every ?A for before(?B, security review, ?A), ?sum must be a number or a date: \[0, 4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\]
- 19 = max(\[0, 4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\])
- ?start must be a number
- ?days must be a number
- 22 = 19 + 3

### 19 = max(\[0, 4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\])

Clause 237:

`A` = 0, `As` = \[4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], `V` = 19

- md:furthest(max, \[4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 0, 19)

### question 1(load test, 19, 21)

Clause 35, line 105:

?task = load test, ?start = 19, ?finish = 21

- plan(load test, 19, 21)

### plan(load test, 19, 21)

Clause 30, line 73:

?task = load test, ?days = 2, ?sum = ?A, ?n = ?B, `List0` = \[0, 4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], ?start = 19, ?finish = 21

- task(load test, 2)
- every ?A for before(?B, load test, ?A), ?sum must be a number or a date: \[0, 4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\]
- 19 = max(\[0, 4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\])
- ?start must be a number
- ?days must be a number
- 21 = 19 + 2

### question 1(launch, 22, 23)

Clause 35, line 105:

?task = launch, ?start = 22, ?finish = 23

- plan(launch, 22, 23)

### plan(launch, 22, 23)

Clause 30, line 73:

?task = launch, ?days = 1, ?sum = ?A, ?n = ?B, `List0` = \[0, 2, 3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?start = 22, ?finish = 23

- task(launch, 1)
- every ?A for before(?B, launch, ?A), ?sum must be a number or a date: \[0, 2, 3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\]
- 22 = max(\[0, 2, 3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\])
- ?start must be a number
- ?days must be a number
- 23 = 22 + 1

### 22 = max(\[0, 2, 3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\])

Clause 237:

`A` = 0, `As` = \[2, 3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], `V` = 22

- md:furthest(max, \[2, 3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 0, 22)

### before(0, requirements, 0)

Clause 26, line 43:

?task = requirements, ?days = 2

- task(requirements, 2)

### before(0, architecture, 0)

Clause 26, line 43:

?task = architecture, ?days = 3

- task(architecture, 3)

### before(0, api, 0)

Clause 26, line 43:

?task = api, ?days = 2

- task(api, 2)

### before(0, database, 0)

Clause 26, line 43:

?task = database, ?days = 4

- task(database, 4)

### before(0, backend, 0)

Clause 26, line 43:

?task = backend, ?days = 6

- task(backend, 6)

### before(0, frontend, 0)

Clause 26, line 43:

?task = frontend, ?days = 5

- task(frontend, 5)

### before(0, authentication, 0)

Clause 26, line 43:

?task = authentication, ?days = 3

- task(authentication, 3)

### before(0, integration, 0)

Clause 26, line 43:

?task = integration, ?days = 4

- task(integration, 4)

### before(0, security review, 0)

Clause 26, line 43:

?task = security review, ?days = 3

- task(security review, 3)

### before(0, load test, 0)

Clause 26, line 43:

?task = load test, ?days = 2

- task(load test, 2)

### before(0, launch, 0)

Clause 26, line 43:

?task = launch, ?days = 1

- task(launch, 1)

### before(1, architecture, 2)

Clause 27, line 47:

?n = 0, ?first = requirements, ?sum = 0, ?task = architecture, ?days = 2, ?next = 1, ?total = 2

- before(0, requirements, 0)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 2 = 0 + 2

### before(1, api, 2)

Clause 27, line 47:

?n = 0, ?first = requirements, ?sum = 0, ?task = api, ?days = 2, ?next = 1, ?total = 2

- before(0, requirements, 0)
- after(api, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 2 = 0 + 2

### before(1, database, 3)

Clause 27, line 47:

?n = 0, ?first = architecture, ?sum = 0, ?task = database, ?days = 3, ?next = 1, ?total = 3

- before(0, architecture, 0)
- after(database, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 3 = 0 + 3

### before(1, authentication, 3)

Clause 27, line 47:

?n = 0, ?first = architecture, ?sum = 0, ?task = authentication, ?days = 3, ?next = 1, ?total = 3

- before(0, architecture, 0)
- after(authentication, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 3 = 0 + 3

### before(1, backend, 2)

Clause 27, line 47:

?n = 0, ?first = api, ?sum = 0, ?task = backend, ?days = 2, ?next = 1, ?total = 2

- before(0, api, 0)
- after(backend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 2 = 0 + 2

### before(1, frontend, 2)

Clause 27, line 47:

?n = 0, ?first = api, ?sum = 0, ?task = frontend, ?days = 2, ?next = 1, ?total = 2

- before(0, api, 0)
- after(frontend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 2 = 0 + 2

### before(1, backend, 4)

Clause 27, line 47:

?n = 0, ?first = database, ?sum = 0, ?task = backend, ?days = 4, ?next = 1, ?total = 4

- before(0, database, 0)
- after(backend, database)
- task(database, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 4 = 0 + 4

### before(1, integration, 6)

Clause 27, line 47:

?n = 0, ?first = backend, ?sum = 0, ?task = integration, ?days = 6, ?next = 1, ?total = 6

- before(0, backend, 0)
- after(integration, backend)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 6 = 0 + 6

### before(1, integration, 5)

Clause 27, line 47:

?n = 0, ?first = frontend, ?sum = 0, ?task = integration, ?days = 5, ?next = 1, ?total = 5

- before(0, frontend, 0)
- after(integration, frontend)
- task(frontend, 5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 5 = 0 + 5

### before(1, integration, 3)

Clause 27, line 47:

?n = 0, ?first = authentication, ?sum = 0, ?task = integration, ?days = 3, ?next = 1, ?total = 3

- before(0, authentication, 0)
- after(integration, authentication)
- task(authentication, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 3 = 0 + 3

### before(1, security review, 4)

Clause 27, line 47:

?n = 0, ?first = integration, ?sum = 0, ?task = security review, ?days = 4, ?next = 1, ?total = 4

- before(0, integration, 0)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 4 = 0 + 4

### before(1, load test, 4)

Clause 27, line 47:

?n = 0, ?first = integration, ?sum = 0, ?task = load test, ?days = 4, ?next = 1, ?total = 4

- before(0, integration, 0)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 4 = 0 + 4

### before(1, launch, 3)

Clause 27, line 47:

?n = 0, ?first = security review, ?sum = 0, ?task = launch, ?days = 3, ?next = 1, ?total = 3

- before(0, security review, 0)
- after(launch, security review)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 3 = 0 + 3

### before(1, launch, 2)

Clause 27, line 47:

?n = 0, ?first = load test, ?sum = 0, ?task = launch, ?days = 2, ?next = 1, ?total = 2

- before(0, load test, 0)
- after(launch, load test)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 2 = 0 + 2

### before(2, database, 5)

Clause 27, line 47:

?n = 1, ?first = architecture, ?sum = 2, ?task = database, ?days = 3, ?next = 2, ?total = 5

- before(1, architecture, 2)
- after(database, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 5 = 2 + 3

### before(2, authentication, 5)

Clause 27, line 47:

?n = 1, ?first = architecture, ?sum = 2, ?task = authentication, ?days = 3, ?next = 2, ?total = 5

- before(1, architecture, 2)
- after(authentication, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 5 = 2 + 3

### before(2, backend, 4)

Clause 27, line 47:

?n = 1, ?first = api, ?sum = 2, ?task = backend, ?days = 2, ?next = 2, ?total = 4

- before(1, api, 2)
- after(backend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 4 = 2 + 2

### before(2, frontend, 4)

Clause 27, line 47:

?n = 1, ?first = api, ?sum = 2, ?task = frontend, ?days = 2, ?next = 2, ?total = 4

- before(1, api, 2)
- after(frontend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 4 = 2 + 2

### before(2, backend, 7)

Clause 27, line 47:

?n = 1, ?first = database, ?sum = 3, ?task = backend, ?days = 4, ?next = 2, ?total = 7

- before(1, database, 3)
- after(backend, database)
- task(database, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 3 + 4

### before(2, integration, 6)

Clause 27, line 47:

?n = 1, ?first = authentication, ?sum = 3, ?task = integration, ?days = 3, ?next = 2, ?total = 6

- before(1, authentication, 3)
- after(integration, authentication)
- task(authentication, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 6 = 3 + 3

### before(2, integration, 8)

Clause 27, line 47:

?n = 1, ?first = backend, ?sum = 2, ?task = integration, ?days = 6, ?next = 2, ?total = 8

- before(1, backend, 2)
- after(integration, backend)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 8 = 2 + 6

### before(2, integration, 7)

Clause 27, line 47:

?n = 1, ?first = frontend, ?sum = 2, ?task = integration, ?days = 5, ?next = 2, ?total = 7

- before(1, frontend, 2)
- after(integration, frontend)
- task(frontend, 5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 2 + 5

### before(2, integration, 10)

Clause 27, line 47:

?n = 1, ?first = backend, ?sum = 4, ?task = integration, ?days = 6, ?next = 2, ?total = 10

- before(1, backend, 4)
- after(integration, backend)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 4 + 6

### before(2, security review, 10)

Clause 27, line 47:

?n = 1, ?first = integration, ?sum = 6, ?task = security review, ?days = 4, ?next = 2, ?total = 10

- before(1, integration, 6)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 6 + 4

### before(2, load test, 10)

Clause 27, line 47:

?n = 1, ?first = integration, ?sum = 6, ?task = load test, ?days = 4, ?next = 2, ?total = 10

- before(1, integration, 6)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 6 + 4

### before(2, security review, 9)

Clause 27, line 47:

?n = 1, ?first = integration, ?sum = 5, ?task = security review, ?days = 4, ?next = 2, ?total = 9

- before(1, integration, 5)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 9 = 5 + 4

### before(2, load test, 9)

Clause 27, line 47:

?n = 1, ?first = integration, ?sum = 5, ?task = load test, ?days = 4, ?next = 2, ?total = 9

- before(1, integration, 5)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 9 = 5 + 4

### before(2, security review, 7)

Clause 27, line 47:

?n = 1, ?first = integration, ?sum = 3, ?task = security review, ?days = 4, ?next = 2, ?total = 7

- before(1, integration, 3)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 3 + 4

### before(2, load test, 7)

Clause 27, line 47:

?n = 1, ?first = integration, ?sum = 3, ?task = load test, ?days = 4, ?next = 2, ?total = 7

- before(1, integration, 3)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 3 + 4

### before(2, launch, 7)

Clause 27, line 47:

?n = 1, ?first = security review, ?sum = 4, ?task = launch, ?days = 3, ?next = 2, ?total = 7

- before(1, security review, 4)
- after(launch, security review)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 4 + 3

### before(2, launch, 6)

Clause 27, line 47:

?n = 1, ?first = load test, ?sum = 4, ?task = launch, ?days = 2, ?next = 2, ?total = 6

- before(1, load test, 4)
- after(launch, load test)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 6 = 4 + 2

### before(3, backend, 9)

Clause 27, line 47:

?n = 2, ?first = database, ?sum = 5, ?task = backend, ?days = 4, ?next = 3, ?total = 9

- before(2, database, 5)
- after(backend, database)
- task(database, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 9 = 5 + 4

### before(3, integration, 8)

Clause 27, line 47:

?n = 2, ?first = authentication, ?sum = 5, ?task = integration, ?days = 3, ?next = 3, ?total = 8

- before(2, authentication, 5)
- after(integration, authentication)
- task(authentication, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 8 = 5 + 3

### before(3, integration, 10)

Clause 27, line 47:

?n = 2, ?first = backend, ?sum = 4, ?task = integration, ?days = 6, ?next = 3, ?total = 10

- before(2, backend, 4)
- after(integration, backend)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 4 + 6

### before(3, integration, 9)

Clause 27, line 47:

?n = 2, ?first = frontend, ?sum = 4, ?task = integration, ?days = 5, ?next = 3, ?total = 9

- before(2, frontend, 4)
- after(integration, frontend)
- task(frontend, 5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 9 = 4 + 5

### before(3, integration, 13)

Clause 27, line 47:

?n = 2, ?first = backend, ?sum = 7, ?task = integration, ?days = 6, ?next = 3, ?total = 13

- before(2, backend, 7)
- after(integration, backend)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 7 + 6

### before(3, security review, 10)

Clause 27, line 47:

?n = 2, ?first = integration, ?sum = 6, ?task = security review, ?days = 4, ?next = 3, ?total = 10

- before(2, integration, 6)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 6 + 4

### before(3, load test, 10)

Clause 27, line 47:

?n = 2, ?first = integration, ?sum = 6, ?task = load test, ?days = 4, ?next = 3, ?total = 10

- before(2, integration, 6)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 6 + 4

### before(3, security review, 12)

Clause 27, line 47:

?n = 2, ?first = integration, ?sum = 8, ?task = security review, ?days = 4, ?next = 3, ?total = 12

- before(2, integration, 8)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 8 + 4

### before(3, load test, 12)

Clause 27, line 47:

?n = 2, ?first = integration, ?sum = 8, ?task = load test, ?days = 4, ?next = 3, ?total = 12

- before(2, integration, 8)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 8 + 4

### before(3, security review, 11)

Clause 27, line 47:

?n = 2, ?first = integration, ?sum = 7, ?task = security review, ?days = 4, ?next = 3, ?total = 11

- before(2, integration, 7)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 11 = 7 + 4

### before(3, load test, 11)

Clause 27, line 47:

?n = 2, ?first = integration, ?sum = 7, ?task = load test, ?days = 4, ?next = 3, ?total = 11

- before(2, integration, 7)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 11 = 7 + 4

### before(3, security review, 14)

Clause 27, line 47:

?n = 2, ?first = integration, ?sum = 10, ?task = security review, ?days = 4, ?next = 3, ?total = 14

- before(2, integration, 10)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 10 + 4

### before(3, load test, 14)

Clause 27, line 47:

?n = 2, ?first = integration, ?sum = 10, ?task = load test, ?days = 4, ?next = 3, ?total = 14

- before(2, integration, 10)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 10 + 4

### before(3, launch, 13)

Clause 27, line 47:

?n = 2, ?first = security review, ?sum = 10, ?task = launch, ?days = 3, ?next = 3, ?total = 13

- before(2, security review, 10)
- after(launch, security review)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 10 + 3

### before(3, launch, 12)

Clause 27, line 47:

?n = 2, ?first = load test, ?sum = 10, ?task = launch, ?days = 2, ?next = 3, ?total = 12

- before(2, load test, 10)
- after(launch, load test)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 10 + 2

### before(3, launch, 11)

Clause 27, line 47:

?n = 2, ?first = load test, ?sum = 9, ?task = launch, ?days = 2, ?next = 3, ?total = 11

- before(2, load test, 9)
- after(launch, load test)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 11 = 9 + 2

### before(3, launch, 10)

Clause 27, line 47:

?n = 2, ?first = security review, ?sum = 7, ?task = launch, ?days = 3, ?next = 3, ?total = 10

- before(2, security review, 7)
- after(launch, security review)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 7 + 3

### before(3, launch, 9)

Clause 27, line 47:

?n = 2, ?first = load test, ?sum = 7, ?task = launch, ?days = 2, ?next = 3, ?total = 9

- before(2, load test, 7)
- after(launch, load test)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 9 = 7 + 2

### before(4, integration, 15)

Clause 27, line 47:

?n = 3, ?first = backend, ?sum = 9, ?task = integration, ?days = 6, ?next = 4, ?total = 15

- before(3, backend, 9)
- after(integration, backend)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 9 + 6

### before(4, security review, 12)

Clause 27, line 47:

?n = 3, ?first = integration, ?sum = 8, ?task = security review, ?days = 4, ?next = 4, ?total = 12

- before(3, integration, 8)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 8 + 4

### before(4, load test, 12)

Clause 27, line 47:

?n = 3, ?first = integration, ?sum = 8, ?task = load test, ?days = 4, ?next = 4, ?total = 12

- before(3, integration, 8)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 8 + 4

### before(4, security review, 14)

Clause 27, line 47:

?n = 3, ?first = integration, ?sum = 10, ?task = security review, ?days = 4, ?next = 4, ?total = 14

- before(3, integration, 10)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 10 + 4

### before(4, load test, 14)

Clause 27, line 47:

?n = 3, ?first = integration, ?sum = 10, ?task = load test, ?days = 4, ?next = 4, ?total = 14

- before(3, integration, 10)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 10 + 4

### before(4, security review, 13)

Clause 27, line 47:

?n = 3, ?first = integration, ?sum = 9, ?task = security review, ?days = 4, ?next = 4, ?total = 13

- before(3, integration, 9)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 9 + 4

### before(4, load test, 13)

Clause 27, line 47:

?n = 3, ?first = integration, ?sum = 9, ?task = load test, ?days = 4, ?next = 4, ?total = 13

- before(3, integration, 9)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 9 + 4

### before(4, security review, 17)

Clause 27, line 47:

?n = 3, ?first = integration, ?sum = 13, ?task = security review, ?days = 4, ?next = 4, ?total = 17

- before(3, integration, 13)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 13 + 4

### before(4, load test, 17)

Clause 27, line 47:

?n = 3, ?first = integration, ?sum = 13, ?task = load test, ?days = 4, ?next = 4, ?total = 17

- before(3, integration, 13)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 13 + 4

### before(4, launch, 13)

Clause 27, line 47:

?n = 3, ?first = security review, ?sum = 10, ?task = launch, ?days = 3, ?next = 4, ?total = 13

- before(3, security review, 10)
- after(launch, security review)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 10 + 3

### before(4, launch, 12)

Clause 27, line 47:

?n = 3, ?first = load test, ?sum = 10, ?task = launch, ?days = 2, ?next = 4, ?total = 12

- before(3, load test, 10)
- after(launch, load test)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 10 + 2

### before(4, launch, 15)

Clause 27, line 47:

?n = 3, ?first = security review, ?sum = 12, ?task = launch, ?days = 3, ?next = 4, ?total = 15

- before(3, security review, 12)
- after(launch, security review)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 12 + 3

### before(4, launch, 14)

Clause 27, line 47:

?n = 3, ?first = load test, ?sum = 12, ?task = launch, ?days = 2, ?next = 4, ?total = 14

- before(3, load test, 12)
- after(launch, load test)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 12 + 2

### before(4, launch, 17)

Clause 27, line 47:

?n = 3, ?first = security review, ?sum = 14, ?task = launch, ?days = 3, ?next = 4, ?total = 17

- before(3, security review, 14)
- after(launch, security review)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 14 + 3

### before(4, launch, 16)

Clause 27, line 47:

?n = 3, ?first = load test, ?sum = 14, ?task = launch, ?days = 2, ?next = 4, ?total = 16

- before(3, load test, 14)
- after(launch, load test)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 16 = 14 + 2

### before(5, security review, 19)

Clause 27, line 47:

?n = 4, ?first = integration, ?sum = 15, ?task = security review, ?days = 4, ?next = 5, ?total = 19

- before(4, integration, 15)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 19 = 15 + 4

### before(5, load test, 19)

Clause 27, line 47:

?n = 4, ?first = integration, ?sum = 15, ?task = load test, ?days = 4, ?next = 5, ?total = 19

- before(4, integration, 15)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 19 = 15 + 4

### before(5, launch, 15)

Clause 27, line 47:

?n = 4, ?first = security review, ?sum = 12, ?task = launch, ?days = 3, ?next = 5, ?total = 15

- before(4, security review, 12)
- after(launch, security review)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 12 + 3

### before(5, launch, 14)

Clause 27, line 47:

?n = 4, ?first = load test, ?sum = 12, ?task = launch, ?days = 2, ?next = 5, ?total = 14

- before(4, load test, 12)
- after(launch, load test)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 12 + 2

### before(5, launch, 17)

Clause 27, line 47:

?n = 4, ?first = security review, ?sum = 14, ?task = launch, ?days = 3, ?next = 5, ?total = 17

- before(4, security review, 14)
- after(launch, security review)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 14 + 3

### before(5, launch, 16)

Clause 27, line 47:

?n = 4, ?first = load test, ?sum = 14, ?task = launch, ?days = 2, ?next = 5, ?total = 16

- before(4, load test, 14)
- after(launch, load test)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 16 = 14 + 2

### before(5, launch, 20)

Clause 27, line 47:

?n = 4, ?first = security review, ?sum = 17, ?task = launch, ?days = 3, ?next = 5, ?total = 20

- before(4, security review, 17)
- after(launch, security review)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 20 = 17 + 3

### before(5, launch, 19)

Clause 27, line 47:

?n = 4, ?first = load test, ?sum = 17, ?task = launch, ?days = 2, ?next = 5, ?total = 19

- before(4, load test, 17)
- after(launch, load test)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 19 = 17 + 2

### before(6, launch, 22)

Clause 27, line 47:

?n = 5, ?first = security review, ?sum = 19, ?task = launch, ?days = 3, ?next = 6, ?total = 22

- before(5, security review, 19)
- after(launch, security review)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 11
- ?sum must be a number
- ?days must be a number
- 22 = 19 + 3

### before(6, launch, 21)

Clause 27, line 47:

?n = 5, ?first = load test, ?sum = 19, ?task = launch, ?days = 2, ?next = 6, ?total = 21

- before(5, load test, 19)
- after(launch, load test)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 11
- ?sum must be a number
- ?days must be a number
- 21 = 19 + 2

### question 2(23)

Clause 37, line 106:

?end = 23

- release(23)

### release(23)

Clause 31, line 79:

?finish = ?C, ?task = ?D, ?start = ?E, `List0` = \[2, 4, 5, 8, 9, 9, 15, 19, 21, 22, 23\], ?end = 23

- every ?C for plan(?D, ?E, ?C), ?finish must be a number or a date: \[2, 4, 5, 8, 9, 9, 15, 19, 21, 22, 23\]
- 23 = max(\[2, 4, 5, 8, 9, 9, 15, 19, 21, 22, 23\])

### 23 = max(\[2, 4, 5, 8, 9, 9, 15, 19, 21, 22, 23\])

Clause 237:

`A` = 2, `As` = \[4, 5, 8, 9, 9, 15, 19, 21, 22, 23\], `V` = 23

- md:furthest(max, \[4, 5, 8, 9, 9, 15, 19, 21, 22, 23\], 2, 23)

### question 3(requirements)

Clause 39, line 107:

?task = requirements

- critical(requirements)

### critical(requirements)

Clause 33, line 90:

?task = requirements

- slack(requirements, 0)

### slack(requirements, 0)

Clause 32, line 83:

?end = 23, ?task = requirements, ?start = 0, ?finish = 2, ?sum = ?F, ?n = ?G, `List0` = \[2, 4, 5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?longest = 23, ?room = 0

- release(23)
- plan(requirements, 0, 2)
- every ?F for onward(?G, requirements, ?F), ?sum must be a number or a date: \[2, 4, 5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\]
- 23 = max(\[2, 4, 5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\])
- ?end must be a number
- ?start must be a number
- ?longest must be a number
- 0 = 23 - 0 - 23

### 23 = max(\[2, 4, 5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\])

Clause 237:

`A` = 2, `As` = \[4, 5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], `V` = 23

- md:furthest(max, \[4, 5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 2, 23)

### question 3(architecture)

Clause 39, line 107:

?task = architecture

- critical(architecture)

### critical(architecture)

Clause 33, line 90:

?task = architecture

- slack(architecture, 0)

### slack(architecture, 0)

Clause 32, line 83:

?end = 23, ?task = architecture, ?start = 2, ?finish = 5, ?sum = ?F, ?n = ?G, `List0` = \[3, 6, 7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], ?longest = 21, ?room = 0

- release(23)
- plan(architecture, 2, 5)
- every ?F for onward(?G, architecture, ?F), ?sum must be a number or a date: \[3, 6, 7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\]
- 21 = max(\[3, 6, 7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\])
- ?end must be a number
- ?start must be a number
- ?longest must be a number
- 0 = 23 - 2 - 21

### 21 = max(\[3, 6, 7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\])

Clause 237:

`A` = 3, `As` = \[6, 7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], `V` = 21

- md:furthest(max, \[6, 7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 3, 21)

### question 3(database)

Clause 39, line 107:

?task = database

- critical(database)

### critical(database)

Clause 33, line 90:

?task = database

- slack(database, 0)

### slack(database, 0)

Clause 32, line 83:

?end = 23, ?task = database, ?start = 5, ?finish = 9, ?sum = ?F, ?n = ?G, `List0` = \[4, 10, 14, 16, 17, 17, 18\], ?longest = 18, ?room = 0

- release(23)
- plan(database, 5, 9)
- every ?F for onward(?G, database, ?F), ?sum must be a number or a date: \[4, 10, 14, 16, 17, 17, 18\]
- 18 = max(\[4, 10, 14, 16, 17, 17, 18\])
- ?end must be a number
- ?start must be a number
- ?longest must be a number
- 0 = 23 - 5 - 18

### 18 = max(\[4, 10, 14, 16, 17, 17, 18\])

Clause 237:

`A` = 4, `As` = \[10, 14, 16, 17, 17, 18\], `V` = 18

- md:furthest(max, \[10, 14, 16, 17, 17, 18\], 4, 18)

### question 3(backend)

Clause 39, line 107:

?task = backend

- critical(backend)

### critical(backend)

Clause 33, line 90:

?task = backend

- slack(backend, 0)

### slack(backend, 0)

Clause 32, line 83:

?end = 23, ?task = backend, ?start = 9, ?finish = 15, ?sum = ?F, ?n = ?G, `List0` = \[6, 10, 12, 13, 13, 14\], ?longest = 14, ?room = 0

- release(23)
- plan(backend, 9, 15)
- every ?F for onward(?G, backend, ?F), ?sum must be a number or a date: \[6, 10, 12, 13, 13, 14\]
- 14 = max(\[6, 10, 12, 13, 13, 14\])
- ?end must be a number
- ?start must be a number
- ?longest must be a number
- 0 = 23 - 9 - 14

### 14 = max(\[6, 10, 12, 13, 13, 14\])

Clause 237:

`A` = 6, `As` = \[10, 12, 13, 13, 14\], `V` = 14

- md:furthest(max, \[10, 12, 13, 13, 14\], 6, 14)

### question 3(integration)

Clause 39, line 107:

?task = integration

- critical(integration)

### critical(integration)

Clause 33, line 90:

?task = integration

- slack(integration, 0)

### slack(integration, 0)

Clause 32, line 83:

?end = 23, ?task = integration, ?start = 15, ?finish = 19, ?sum = ?F, ?n = ?G, `List0` = \[4, 6, 7, 7, 8\], ?longest = 8, ?room = 0

- release(23)
- plan(integration, 15, 19)
- every ?F for onward(?G, integration, ?F), ?sum must be a number or a date: \[4, 6, 7, 7, 8\]
- 8 = max(\[4, 6, 7, 7, 8\])
- ?end must be a number
- ?start must be a number
- ?longest must be a number
- 0 = 23 - 15 - 8

### 8 = max(\[4, 6, 7, 7, 8\])

Clause 237:

`A` = 4, `As` = \[6, 7, 7, 8\], `V` = 8

- md:furthest(max, \[6, 7, 7, 8\], 4, 8)

### question 3(security review)

Clause 39, line 107:

?task = security review

- critical(security review)

### critical(security review)

Clause 33, line 90:

?task = security review

- slack(security review, 0)

### slack(security review, 0)

Clause 32, line 83:

?end = 23, ?task = security review, ?start = 19, ?finish = 22, ?sum = ?F, ?n = ?G, `List0` = \[3, 4\], ?longest = 4, ?room = 0

- release(23)
- plan(security review, 19, 22)
- every ?F for onward(?G, security review, ?F), ?sum must be a number or a date: \[3, 4\]
- 4 = max(\[3, 4\])
- ?end must be a number
- ?start must be a number
- ?longest must be a number
- 0 = 23 - 19 - 4

### 4 = max(\[3, 4\])

Clause 237:

`A` = 3, `As` = \[4\], `V` = 4

- md:furthest(max, \[4\], 3, 4)

### question 3(launch)

Clause 39, line 107:

?task = launch

- critical(launch)

### critical(launch)

Clause 33, line 90:

?task = launch

- slack(launch, 0)

### slack(launch, 0)

Clause 32, line 83:

?end = 23, ?task = launch, ?start = 22, ?finish = 23, ?sum = ?F, ?n = ?G, `List0` = \[1\], ?longest = 1, ?room = 0

- release(23)
- plan(launch, 22, 23)
- every ?F for onward(?G, launch, ?F), ?sum must be a number or a date: \[1\]
- 1 = max(\[1\])
- ?end must be a number
- ?start must be a number
- ?longest must be a number
- 0 = 23 - 22 - 1

### 1 = max(\[1\])

Clause 237:

`A` = 1, `As` = "\[\]", `V` = 1

- md:furthest(max, "\[\]", 1, 1)

### slack(api, 5)

Clause 32, line 83:

?end = 23, ?task = api, ?start = 2, ?finish = 4, ?sum = ?F, ?n = ?G, `List0` = \[2, 7, 8, 11, 12, 13, 14, 14, 15, 15, 16\], ?longest = 16, ?room = 5

- release(23)
- plan(api, 2, 4)
- every ?F for onward(?G, api, ?F), ?sum must be a number or a date: \[2, 7, 8, 11, 12, 13, 14, 14, 15, 15, 16\]
- 16 = max(\[2, 7, 8, 11, 12, 13, 14, 14, 15, 15, 16\])
- ?end must be a number
- ?start must be a number
- ?longest must be a number
- 5 = 23 - 2 - 16

### 16 = max(\[2, 7, 8, 11, 12, 13, 14, 14, 15, 15, 16\])

Clause 237:

`A` = 2, `As` = \[7, 8, 11, 12, 13, 14, 14, 15, 15, 16\], `V` = 16

- md:furthest(max, \[7, 8, 11, 12, 13, 14, 14, 15, 15, 16\], 2, 16)

### slack(frontend, 6)

Clause 32, line 83:

?end = 23, ?task = frontend, ?start = 4, ?finish = 9, ?sum = ?F, ?n = ?G, `List0` = \[5, 9, 11, 12, 12, 13\], ?longest = 13, ?room = 6

- release(23)
- plan(frontend, 4, 9)
- every ?F for onward(?G, frontend, ?F), ?sum must be a number or a date: \[5, 9, 11, 12, 12, 13\]
- 13 = max(\[5, 9, 11, 12, 12, 13\])
- ?end must be a number
- ?start must be a number
- ?longest must be a number
- 6 = 23 - 4 - 13

### 13 = max(\[5, 9, 11, 12, 12, 13\])

Clause 237:

`A` = 5, `As` = \[9, 11, 12, 12, 13\], `V` = 13

- md:furthest(max, \[9, 11, 12, 12, 13\], 5, 13)

### slack(authentication, 7)

Clause 32, line 83:

?end = 23, ?task = authentication, ?start = 5, ?finish = 8, ?sum = ?F, ?n = ?G, `List0` = \[3, 7, 9, 10, 10, 11\], ?longest = 11, ?room = 7

- release(23)
- plan(authentication, 5, 8)
- every ?F for onward(?G, authentication, ?F), ?sum must be a number or a date: \[3, 7, 9, 10, 10, 11\]
- 11 = max(\[3, 7, 9, 10, 10, 11\])
- ?end must be a number
- ?start must be a number
- ?longest must be a number
- 7 = 23 - 5 - 11

### 11 = max(\[3, 7, 9, 10, 10, 11\])

Clause 237:

`A` = 3, `As` = \[7, 9, 10, 10, 11\], `V` = 11

- md:furthest(max, \[7, 9, 10, 10, 11\], 3, 11)

### slack(load test, 1)

Clause 32, line 83:

?end = 23, ?task = load test, ?start = 19, ?finish = 21, ?sum = ?F, ?n = ?G, `List0` = \[2, 3\], ?longest = 3, ?room = 1

- release(23)
- plan(load test, 19, 21)
- every ?F for onward(?G, load test, ?F), ?sum must be a number or a date: \[2, 3\]
- 3 = max(\[2, 3\])
- ?end must be a number
- ?start must be a number
- ?longest must be a number
- 1 = 23 - 19 - 3

### 3 = max(\[2, 3\])

Clause 237:

`A` = 2, `As` = \[3\], `V` = 3

- md:furthest(max, \[3\], 2, 3)

### onward(0, requirements, 2)

Clause 28, line 58:

?task = requirements, ?days = 2

- task(requirements, 2)

### onward(0, architecture, 3)

Clause 28, line 58:

?task = architecture, ?days = 3

- task(architecture, 3)

### onward(0, api, 2)

Clause 28, line 58:

?task = api, ?days = 2

- task(api, 2)

### onward(0, database, 4)

Clause 28, line 58:

?task = database, ?days = 4

- task(database, 4)

### onward(0, backend, 6)

Clause 28, line 58:

?task = backend, ?days = 6

- task(backend, 6)

### onward(0, frontend, 5)

Clause 28, line 58:

?task = frontend, ?days = 5

- task(frontend, 5)

### onward(0, authentication, 3)

Clause 28, line 58:

?task = authentication, ?days = 3

- task(authentication, 3)

### onward(0, integration, 4)

Clause 28, line 58:

?task = integration, ?days = 4

- task(integration, 4)

### onward(0, security review, 3)

Clause 28, line 58:

?task = security review, ?days = 3

- task(security review, 3)

### onward(0, load test, 2)

Clause 28, line 58:

?task = load test, ?days = 2

- task(load test, 2)

### onward(0, launch, 1)

Clause 28, line 58:

?task = launch, ?days = 1

- task(launch, 1)

### onward(1, requirements, 5)

Clause 29, line 62:

?n = 0, ?later = architecture, ?sum = 3, ?task = requirements, ?days = 2, ?next = 1, ?total = 5

- onward(0, architecture, 3)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 5 = 3 + 2

### onward(1, requirements, 4)

Clause 29, line 62:

?n = 0, ?later = api, ?sum = 2, ?task = requirements, ?days = 2, ?next = 1, ?total = 4

- onward(0, api, 2)
- after(api, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 4 = 2 + 2

### onward(1, architecture, 7)

Clause 29, line 62:

?n = 0, ?later = database, ?sum = 4, ?task = architecture, ?days = 3, ?next = 1, ?total = 7

- onward(0, database, 4)
- after(database, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 4 + 3

### onward(1, api, 8)

Clause 29, line 62:

?n = 0, ?later = backend, ?sum = 6, ?task = api, ?days = 2, ?next = 1, ?total = 8

- onward(0, backend, 6)
- after(backend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 8 = 6 + 2

### onward(1, database, 10)

Clause 29, line 62:

?n = 0, ?later = backend, ?sum = 6, ?task = database, ?days = 4, ?next = 1, ?total = 10

- onward(0, backend, 6)
- after(backend, database)
- task(database, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 6 + 4

### onward(1, api, 7)

Clause 29, line 62:

?n = 0, ?later = frontend, ?sum = 5, ?task = api, ?days = 2, ?next = 1, ?total = 7

- onward(0, frontend, 5)
- after(frontend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 5 + 2

### onward(1, architecture, 6)

Clause 29, line 62:

?n = 0, ?later = authentication, ?sum = 3, ?task = architecture, ?days = 3, ?next = 1, ?total = 6

- onward(0, authentication, 3)
- after(authentication, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 6 = 3 + 3

### onward(1, backend, 10)

Clause 29, line 62:

?n = 0, ?later = integration, ?sum = 4, ?task = backend, ?days = 6, ?next = 1, ?total = 10

- onward(0, integration, 4)
- after(integration, backend)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 4 + 6

### onward(1, frontend, 9)

Clause 29, line 62:

?n = 0, ?later = integration, ?sum = 4, ?task = frontend, ?days = 5, ?next = 1, ?total = 9

- onward(0, integration, 4)
- after(integration, frontend)
- task(frontend, 5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 9 = 4 + 5

### onward(1, authentication, 7)

Clause 29, line 62:

?n = 0, ?later = integration, ?sum = 4, ?task = authentication, ?days = 3, ?next = 1, ?total = 7

- onward(0, integration, 4)
- after(integration, authentication)
- task(authentication, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 4 + 3

### onward(1, integration, 7)

Clause 29, line 62:

?n = 0, ?later = security review, ?sum = 3, ?task = integration, ?days = 4, ?next = 1, ?total = 7

- onward(0, security review, 3)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 3 + 4

### onward(1, integration, 6)

Clause 29, line 62:

?n = 0, ?later = load test, ?sum = 2, ?task = integration, ?days = 4, ?next = 1, ?total = 6

- onward(0, load test, 2)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 6 = 2 + 4

### onward(1, security review, 4)

Clause 29, line 62:

?n = 0, ?later = launch, ?sum = 1, ?task = security review, ?days = 3, ?next = 1, ?total = 4

- onward(0, launch, 1)
- after(launch, security review)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 4 = 1 + 3

### onward(1, load test, 3)

Clause 29, line 62:

?n = 0, ?later = launch, ?sum = 1, ?task = load test, ?days = 2, ?next = 1, ?total = 3

- onward(0, launch, 1)
- after(launch, load test)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 3 = 1 + 2

### onward(2, requirements, 9)

Clause 29, line 62:

?n = 1, ?later = architecture, ?sum = 7, ?task = requirements, ?days = 2, ?next = 2, ?total = 9

- onward(1, architecture, 7)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 9 = 7 + 2

### onward(2, requirements, 10)

Clause 29, line 62:

?n = 1, ?later = api, ?sum = 8, ?task = requirements, ?days = 2, ?next = 2, ?total = 10

- onward(1, api, 8)
- after(api, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 8 + 2

### onward(2, architecture, 13)

Clause 29, line 62:

?n = 1, ?later = database, ?sum = 10, ?task = architecture, ?days = 3, ?next = 2, ?total = 13

- onward(1, database, 10)
- after(database, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 10 + 3

### onward(2, requirements, 8)

Clause 29, line 62:

?n = 1, ?later = architecture, ?sum = 6, ?task = requirements, ?days = 2, ?next = 2, ?total = 8

- onward(1, architecture, 6)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 8 = 6 + 2

### onward(2, api, 12)

Clause 29, line 62:

?n = 1, ?later = backend, ?sum = 10, ?task = api, ?days = 2, ?next = 2, ?total = 12

- onward(1, backend, 10)
- after(backend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 10 + 2

### onward(2, database, 14)

Clause 29, line 62:

?n = 1, ?later = backend, ?sum = 10, ?task = database, ?days = 4, ?next = 2, ?total = 14

- onward(1, backend, 10)
- after(backend, database)
- task(database, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 10 + 4

### onward(2, api, 11)

Clause 29, line 62:

?n = 1, ?later = frontend, ?sum = 9, ?task = api, ?days = 2, ?next = 2, ?total = 11

- onward(1, frontend, 9)
- after(frontend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 11 = 9 + 2

### onward(2, architecture, 10)

Clause 29, line 62:

?n = 1, ?later = authentication, ?sum = 7, ?task = architecture, ?days = 3, ?next = 2, ?total = 10

- onward(1, authentication, 7)
- after(authentication, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 7 + 3

### onward(2, backend, 13)

Clause 29, line 62:

?n = 1, ?later = integration, ?sum = 7, ?task = backend, ?days = 6, ?next = 2, ?total = 13

- onward(1, integration, 7)
- after(integration, backend)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 7 + 6

### onward(2, frontend, 12)

Clause 29, line 62:

?n = 1, ?later = integration, ?sum = 7, ?task = frontend, ?days = 5, ?next = 2, ?total = 12

- onward(1, integration, 7)
- after(integration, frontend)
- task(frontend, 5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 7 + 5

### onward(2, authentication, 10)

Clause 29, line 62:

?n = 1, ?later = integration, ?sum = 7, ?task = authentication, ?days = 3, ?next = 2, ?total = 10

- onward(1, integration, 7)
- after(integration, authentication)
- task(authentication, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 7 + 3

### onward(2, backend, 12)

Clause 29, line 62:

?n = 1, ?later = integration, ?sum = 6, ?task = backend, ?days = 6, ?next = 2, ?total = 12

- onward(1, integration, 6)
- after(integration, backend)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 6 + 6

### onward(2, frontend, 11)

Clause 29, line 62:

?n = 1, ?later = integration, ?sum = 6, ?task = frontend, ?days = 5, ?next = 2, ?total = 11

- onward(1, integration, 6)
- after(integration, frontend)
- task(frontend, 5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 11 = 6 + 5

### onward(2, authentication, 9)

Clause 29, line 62:

?n = 1, ?later = integration, ?sum = 6, ?task = authentication, ?days = 3, ?next = 2, ?total = 9

- onward(1, integration, 6)
- after(integration, authentication)
- task(authentication, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 9 = 6 + 3

### onward(2, integration, 8)

Clause 29, line 62:

?n = 1, ?later = security review, ?sum = 4, ?task = integration, ?days = 4, ?next = 2, ?total = 8

- onward(1, security review, 4)
- after(security review, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 8 = 4 + 4

### onward(2, integration, 7)

Clause 29, line 62:

?n = 1, ?later = load test, ?sum = 3, ?task = integration, ?days = 4, ?next = 2, ?total = 7

- onward(1, load test, 3)
- after(load test, integration)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 3 + 4

### onward(3, requirements, 15)

Clause 29, line 62:

?n = 2, ?later = architecture, ?sum = 13, ?task = requirements, ?days = 2, ?next = 3, ?total = 15

- onward(2, architecture, 13)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 13 + 2

### onward(3, requirements, 14)

Clause 29, line 62:

?n = 2, ?later = api, ?sum = 12, ?task = requirements, ?days = 2, ?next = 3, ?total = 14

- onward(2, api, 12)
- after(api, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 12 + 2

### onward(3, architecture, 17)

Clause 29, line 62:

?n = 2, ?later = database, ?sum = 14, ?task = architecture, ?days = 3, ?next = 3, ?total = 17

- onward(2, database, 14)
- after(database, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 14 + 3

### onward(3, requirements, 13)

Clause 29, line 62:

?n = 2, ?later = api, ?sum = 11, ?task = requirements, ?days = 2, ?next = 3, ?total = 13

- onward(2, api, 11)
- after(api, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 11 + 2

### onward(3, requirements, 12)

Clause 29, line 62:

?n = 2, ?later = architecture, ?sum = 10, ?task = requirements, ?days = 2, ?next = 3, ?total = 12

- onward(2, architecture, 10)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 10 + 2

### onward(3, api, 15)

Clause 29, line 62:

?n = 2, ?later = backend, ?sum = 13, ?task = api, ?days = 2, ?next = 3, ?total = 15

- onward(2, backend, 13)
- after(backend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 13 + 2

### onward(3, database, 17)

Clause 29, line 62:

?n = 2, ?later = backend, ?sum = 13, ?task = database, ?days = 4, ?next = 3, ?total = 17

- onward(2, backend, 13)
- after(backend, database)
- task(database, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 13 + 4

### onward(3, api, 14)

Clause 29, line 62:

?n = 2, ?later = frontend, ?sum = 12, ?task = api, ?days = 2, ?next = 3, ?total = 14

- onward(2, frontend, 12)
- after(frontend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 12 + 2

### onward(3, architecture, 13)

Clause 29, line 62:

?n = 2, ?later = authentication, ?sum = 10, ?task = architecture, ?days = 3, ?next = 3, ?total = 13

- onward(2, authentication, 10)
- after(authentication, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 10 + 3

### onward(3, database, 16)

Clause 29, line 62:

?n = 2, ?later = backend, ?sum = 12, ?task = database, ?days = 4, ?next = 3, ?total = 16

- onward(2, backend, 12)
- after(backend, database)
- task(database, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 16 = 12 + 4

### onward(3, api, 13)

Clause 29, line 62:

?n = 2, ?later = frontend, ?sum = 11, ?task = api, ?days = 2, ?next = 3, ?total = 13

- onward(2, frontend, 11)
- after(frontend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 11 + 2

### onward(3, architecture, 12)

Clause 29, line 62:

?n = 2, ?later = authentication, ?sum = 9, ?task = architecture, ?days = 3, ?next = 3, ?total = 12

- onward(2, authentication, 9)
- after(authentication, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 9 + 3

### onward(3, backend, 14)

Clause 29, line 62:

?n = 2, ?later = integration, ?sum = 8, ?task = backend, ?days = 6, ?next = 3, ?total = 14

- onward(2, integration, 8)
- after(integration, backend)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 8 + 6

### onward(3, frontend, 13)

Clause 29, line 62:

?n = 2, ?later = integration, ?sum = 8, ?task = frontend, ?days = 5, ?next = 3, ?total = 13

- onward(2, integration, 8)
- after(integration, frontend)
- task(frontend, 5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 8 + 5

### onward(3, authentication, 11)

Clause 29, line 62:

?n = 2, ?later = integration, ?sum = 8, ?task = authentication, ?days = 3, ?next = 3, ?total = 11

- onward(2, integration, 8)
- after(integration, authentication)
- task(authentication, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 11 = 8 + 3

### onward(3, backend, 13)

Clause 29, line 62:

?n = 2, ?later = integration, ?sum = 7, ?task = backend, ?days = 6, ?next = 3, ?total = 13

- onward(2, integration, 7)
- after(integration, backend)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 7 + 6

### onward(3, frontend, 12)

Clause 29, line 62:

?n = 2, ?later = integration, ?sum = 7, ?task = frontend, ?days = 5, ?next = 3, ?total = 12

- onward(2, integration, 7)
- after(integration, frontend)
- task(frontend, 5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 7 + 5

### onward(3, authentication, 10)

Clause 29, line 62:

?n = 2, ?later = integration, ?sum = 7, ?task = authentication, ?days = 3, ?next = 3, ?total = 10

- onward(2, integration, 7)
- after(integration, authentication)
- task(authentication, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 7 + 3

### onward(4, requirements, 19)

Clause 29, line 62:

?n = 3, ?later = architecture, ?sum = 17, ?task = requirements, ?days = 2, ?next = 4, ?total = 19

- onward(3, architecture, 17)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 19 = 17 + 2

### onward(4, requirements, 17)

Clause 29, line 62:

?n = 3, ?later = api, ?sum = 15, ?task = requirements, ?days = 2, ?next = 4, ?total = 17

- onward(3, api, 15)
- after(api, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 15 + 2

### onward(4, architecture, 20)

Clause 29, line 62:

?n = 3, ?later = database, ?sum = 17, ?task = architecture, ?days = 3, ?next = 4, ?total = 20

- onward(3, database, 17)
- after(database, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 20 = 17 + 3

### onward(4, requirements, 16)

Clause 29, line 62:

?n = 3, ?later = api, ?sum = 14, ?task = requirements, ?days = 2, ?next = 4, ?total = 16

- onward(3, api, 14)
- after(api, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 16 = 14 + 2

### onward(4, requirements, 15)

Clause 29, line 62:

?n = 3, ?later = architecture, ?sum = 13, ?task = requirements, ?days = 2, ?next = 4, ?total = 15

- onward(3, architecture, 13)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 13 + 2

### onward(4, architecture, 19)

Clause 29, line 62:

?n = 3, ?later = database, ?sum = 16, ?task = architecture, ?days = 3, ?next = 4, ?total = 19

- onward(3, database, 16)
- after(database, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 19 = 16 + 3

### onward(4, requirements, 14)

Clause 29, line 62:

?n = 3, ?later = architecture, ?sum = 12, ?task = requirements, ?days = 2, ?next = 4, ?total = 14

- onward(3, architecture, 12)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 12 + 2

### onward(4, api, 16)

Clause 29, line 62:

?n = 3, ?later = backend, ?sum = 14, ?task = api, ?days = 2, ?next = 4, ?total = 16

- onward(3, backend, 14)
- after(backend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 16 = 14 + 2

### onward(4, database, 18)

Clause 29, line 62:

?n = 3, ?later = backend, ?sum = 14, ?task = database, ?days = 4, ?next = 4, ?total = 18

- onward(3, backend, 14)
- after(backend, database)
- task(database, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 18 = 14 + 4

### onward(4, api, 15)

Clause 29, line 62:

?n = 3, ?later = frontend, ?sum = 13, ?task = api, ?days = 2, ?next = 4, ?total = 15

- onward(3, frontend, 13)
- after(frontend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 13 + 2

### onward(4, architecture, 14)

Clause 29, line 62:

?n = 3, ?later = authentication, ?sum = 11, ?task = architecture, ?days = 3, ?next = 4, ?total = 14

- onward(3, authentication, 11)
- after(authentication, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 11 + 3

### onward(4, database, 17)

Clause 29, line 62:

?n = 3, ?later = backend, ?sum = 13, ?task = database, ?days = 4, ?next = 4, ?total = 17

- onward(3, backend, 13)
- after(backend, database)
- task(database, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 13 + 4

### onward(4, api, 14)

Clause 29, line 62:

?n = 3, ?later = frontend, ?sum = 12, ?task = api, ?days = 2, ?next = 4, ?total = 14

- onward(3, frontend, 12)
- after(frontend, api)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 12 + 2

### onward(4, architecture, 13)

Clause 29, line 62:

?n = 3, ?later = authentication, ?sum = 10, ?task = architecture, ?days = 3, ?next = 4, ?total = 13

- onward(3, authentication, 10)
- after(authentication, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 10 + 3

### onward(5, requirements, 22)

Clause 29, line 62:

?n = 4, ?later = architecture, ?sum = 20, ?task = requirements, ?days = 2, ?next = 5, ?total = 22

- onward(4, architecture, 20)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 22 = 20 + 2

### onward(5, requirements, 21)

Clause 29, line 62:

?n = 4, ?later = architecture, ?sum = 19, ?task = requirements, ?days = 2, ?next = 5, ?total = 21

- onward(4, architecture, 19)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 21 = 19 + 2

### onward(5, requirements, 18)

Clause 29, line 62:

?n = 4, ?later = api, ?sum = 16, ?task = requirements, ?days = 2, ?next = 5, ?total = 18

- onward(4, api, 16)
- after(api, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 18 = 16 + 2

### onward(5, architecture, 21)

Clause 29, line 62:

?n = 4, ?later = database, ?sum = 18, ?task = architecture, ?days = 3, ?next = 5, ?total = 21

- onward(4, database, 18)
- after(database, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 21 = 18 + 3

### onward(5, requirements, 17)

Clause 29, line 62:

?n = 4, ?later = api, ?sum = 15, ?task = requirements, ?days = 2, ?next = 5, ?total = 17

- onward(4, api, 15)
- after(api, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 15 + 2

### onward(5, requirements, 16)

Clause 29, line 62:

?n = 4, ?later = architecture, ?sum = 14, ?task = requirements, ?days = 2, ?next = 5, ?total = 16

- onward(4, architecture, 14)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 16 = 14 + 2

### onward(5, architecture, 20)

Clause 29, line 62:

?n = 4, ?later = database, ?sum = 17, ?task = architecture, ?days = 3, ?next = 5, ?total = 20

- onward(4, database, 17)
- after(database, architecture)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 20 = 17 + 3

### onward(5, requirements, 15)

Clause 29, line 62:

?n = 4, ?later = architecture, ?sum = 13, ?task = requirements, ?days = 2, ?next = 5, ?total = 15

- onward(4, architecture, 13)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 13 + 2

### onward(6, requirements, 23)

Clause 29, line 62:

?n = 5, ?later = architecture, ?sum = 21, ?task = requirements, ?days = 2, ?next = 6, ?total = 23

- onward(5, architecture, 21)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 11
- ?sum must be a number
- ?days must be a number
- 23 = 21 + 2

### onward(6, requirements, 22)

Clause 29, line 62:

?n = 5, ?later = architecture, ?sum = 20, ?task = requirements, ?days = 2, ?next = 6, ?total = 22

- onward(5, architecture, 20)
- after(architecture, requirements)
- task(requirements, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 11
- ?sum must be a number
- ?days must be a number
- 22 = 20 + 2

### question 4(requirements, 0)

Clause 41, line 108:

?task = requirements, ?room = 0

- slack(requirements, 0)

### question 4(architecture, 0)

Clause 41, line 108:

?task = architecture, ?room = 0

- slack(architecture, 0)

### question 4(api, 5)

Clause 41, line 108:

?task = api, ?room = 5

- slack(api, 5)

### question 4(database, 0)

Clause 41, line 108:

?task = database, ?room = 0

- slack(database, 0)

### question 4(backend, 0)

Clause 41, line 108:

?task = backend, ?room = 0

- slack(backend, 0)

### question 4(frontend, 6)

Clause 41, line 108:

?task = frontend, ?room = 6

- slack(frontend, 6)

### question 4(authentication, 7)

Clause 41, line 108:

?task = authentication, ?room = 7

- slack(authentication, 7)

### question 4(integration, 0)

Clause 41, line 108:

?task = integration, ?room = 0

- slack(integration, 0)

### question 4(security review, 0)

Clause 41, line 108:

?task = security review, ?room = 0

- slack(security review, 0)

### question 4(load test, 1)

Clause 41, line 108:

?task = load test, ?room = 1

- slack(load test, 1)

### question 4(launch, 0)

Clause 41, line 108:

?task = launch, ?room = 0

- slack(launch, 0)

### check 1 holds(requirements, 0, 2)

Clause 43, line 114:

?task = requirements, ?start = 0, ?finish = 2, ?first = ?H, `List0` = "\[\]", `Total0` = 0

- plan(requirements, 0, 2)
- every ?H for overlap(requirements, ?H): \[\]
- 0 = count(\[\])
- 0 = 0
- ?start must be a number or a date
- 0 \>= 0

### check 1 holds(architecture, 2, 5)

Clause 43, line 114:

?task = architecture, ?start = 2, ?finish = 5, ?first = ?H, `List0` = "\[\]", `Total0` = 0

- plan(architecture, 2, 5)
- every ?H for overlap(architecture, ?H): \[\]
- 0 = count(\[\])
- 0 = 0
- ?start must be a number or a date
- 2 \>= 0

### check 1 holds(api, 2, 4)

Clause 43, line 114:

?task = api, ?start = 2, ?finish = 4, ?first = ?H, `List0` = "\[\]", `Total0` = 0

- plan(api, 2, 4)
- every ?H for overlap(api, ?H): \[\]
- 0 = count(\[\])
- 0 = 0
- ?start must be a number or a date
- 2 \>= 0

### check 1 holds(database, 5, 9)

Clause 43, line 114:

?task = database, ?start = 5, ?finish = 9, ?first = ?H, `List0` = "\[\]", `Total0` = 0

- plan(database, 5, 9)
- every ?H for overlap(database, ?H): \[\]
- 0 = count(\[\])
- 0 = 0
- ?start must be a number or a date
- 5 \>= 0

### check 1 holds(backend, 9, 15)

Clause 43, line 114:

?task = backend, ?start = 9, ?finish = 15, ?first = ?H, `List0` = "\[\]", `Total0` = 0

- plan(backend, 9, 15)
- every ?H for overlap(backend, ?H): \[\]
- 0 = count(\[\])
- 0 = 0
- ?start must be a number or a date
- 9 \>= 0

### check 1 holds(frontend, 4, 9)

Clause 43, line 114:

?task = frontend, ?start = 4, ?finish = 9, ?first = ?H, `List0` = "\[\]", `Total0` = 0

- plan(frontend, 4, 9)
- every ?H for overlap(frontend, ?H): \[\]
- 0 = count(\[\])
- 0 = 0
- ?start must be a number or a date
- 4 \>= 0

### check 1 holds(authentication, 5, 8)

Clause 43, line 114:

?task = authentication, ?start = 5, ?finish = 8, ?first = ?H, `List0` = "\[\]", `Total0` = 0

- plan(authentication, 5, 8)
- every ?H for overlap(authentication, ?H): \[\]
- 0 = count(\[\])
- 0 = 0
- ?start must be a number or a date
- 5 \>= 0

### check 1 holds(integration, 15, 19)

Clause 43, line 114:

?task = integration, ?start = 15, ?finish = 19, ?first = ?H, `List0` = "\[\]", `Total0` = 0

- plan(integration, 15, 19)
- every ?H for overlap(integration, ?H): \[\]
- 0 = count(\[\])
- 0 = 0
- ?start must be a number or a date
- 15 \>= 0

### check 1 holds(security review, 19, 22)

Clause 43, line 114:

?task = security review, ?start = 19, ?finish = 22, ?first = ?H, `List0` = "\[\]", `Total0` = 0

- plan(security review, 19, 22)
- every ?H for overlap(security review, ?H): \[\]
- 0 = count(\[\])
- 0 = 0
- ?start must be a number or a date
- 19 \>= 0

### check 1 holds(load test, 19, 21)

Clause 43, line 114:

?task = load test, ?start = 19, ?finish = 21, ?first = ?H, `List0` = "\[\]", `Total0` = 0

- plan(load test, 19, 21)
- every ?H for overlap(load test, ?H): \[\]
- 0 = count(\[\])
- 0 = 0
- ?start must be a number or a date
- 19 \>= 0

### check 1 holds(launch, 22, 23)

Clause 43, line 114:

?task = launch, ?start = 22, ?finish = 23, ?first = ?H, `List0` = "\[\]", `Total0` = 0

- plan(launch, 22, 23)
- every ?H for overlap(launch, ?H): \[\]
- 0 = count(\[\])
- 0 = 0
- ?start must be a number or a date
- 22 \>= 0

### check 2 holds(23)

Clause 47, line 121:

?end = 23, ?days = ?I, ?task = ?J, `List0` = \[1, 2, 3, 3, 4, 4, 6\], `Total0` = 23

- release(23)
- every ?I for critical(?J), task(?J, ?I), ?days must be a number: \[1, 2, 3, 3, 4, 4, 6\]
- 23 = sum(\[1, 2, 3, 3, 4, 4, 6\])
- ?end must be a number
- 23 = 23

### 23 = sum(\[1, 2, 3, 3, 4, 4, 6\])

Clause 230:

`L` = \[1, 2, 3, 3, 4, 4, 6\], `N` = 23

- md:added(\[1, 2, 3, 3, 4, 4, 6\], 0, none, 23)

## Derived facts

### question 1(?K, ?L, ?M)

- question 1(requirements, 0, 2)
- question 1(architecture, 2, 5)
- question 1(api, 2, 4)
- question 1(database, 5, 9)
- question 1(backend, 9, 15)
- question 1(frontend, 4, 9)
- question 1(authentication, 5, 8)
- question 1(integration, 15, 19)
- question 1(security review, 19, 22)
- question 1(load test, 19, 21)
- question 1(launch, 22, 23)

### plan(?K, ?L, ?M)

- plan(requirements, 0, 2)
- plan(architecture, 2, 5)
- plan(api, 2, 4)
- plan(database, 5, 9)
- plan(backend, 9, 15)
- plan(frontend, 4, 9)
- plan(authentication, 5, 8)
- plan(integration, 15, 19)
- plan(security review, 19, 22)
- plan(load test, 19, 21)
- plan(launch, 22, 23)

### before(?K, ?L, ?M)

- before(0, requirements, 0)
- before(0, architecture, 0)
- before(0, api, 0)
- before(0, database, 0)
- before(0, backend, 0)
- before(0, frontend, 0)
- before(0, authentication, 0)
- before(0, integration, 0)
- before(0, security review, 0)
- before(0, load test, 0)
- before(0, launch, 0)
- before(1, architecture, 2)
- before(1, api, 2)
- before(1, database, 3)
- before(1, authentication, 3)
- before(1, backend, 2)
- before(1, frontend, 2)
- before(1, backend, 4)
- before(1, integration, 6)
- before(1, integration, 5)
- before(1, integration, 3)
- before(1, security review, 4)
- before(1, load test, 4)
- before(1, launch, 3)
- before(1, launch, 2)
- before(2, database, 5)
- before(2, authentication, 5)
- before(2, backend, 4)
- before(2, frontend, 4)
- before(2, backend, 7)
- before(2, integration, 6)
- before(2, integration, 8)
- before(2, integration, 7)
- before(2, integration, 10)
- before(2, security review, 10)
- before(2, load test, 10)
- before(2, security review, 9)
- before(2, load test, 9)
- before(2, security review, 7)
- before(2, load test, 7)
- before(2, launch, 7)
- before(2, launch, 6)
- before(3, backend, 9)
- before(3, integration, 8)
- before(3, integration, 10)
- before(3, integration, 9)
- before(3, integration, 13)
- before(3, security review, 10)
- before(3, load test, 10)
- before(3, security review, 12)
- before(3, load test, 12)
- before(3, security review, 11)
- before(3, load test, 11)
- before(3, security review, 14)
- before(3, load test, 14)
- before(3, launch, 13)
- before(3, launch, 12)
- before(3, launch, 11)
- before(3, launch, 10)
- before(3, launch, 9)
- before(4, integration, 15)
- before(4, security review, 12)
- before(4, load test, 12)
- before(4, security review, 14)
- before(4, load test, 14)
- before(4, security review, 13)
- before(4, load test, 13)
- before(4, security review, 17)
- before(4, load test, 17)
- before(4, launch, 13)
- before(4, launch, 12)
- before(4, launch, 15)
- before(4, launch, 14)
- before(4, launch, 17)
- before(4, launch, 16)
- before(5, security review, 19)
- before(5, load test, 19)
- before(5, launch, 15)
- before(5, launch, 14)
- before(5, launch, 17)
- before(5, launch, 16)
- before(5, launch, 20)
- before(5, launch, 19)
- before(6, launch, 22)
- before(6, launch, 21)

### question 2(?K)

- question 2(23)

### release(?K)

- release(23)

### question 3(?K)

- question 3(requirements)
- question 3(architecture)
- question 3(database)
- question 3(backend)
- question 3(integration)
- question 3(security review)
- question 3(launch)

### critical(?K)

- critical(requirements)
- critical(architecture)
- critical(database)
- critical(backend)
- critical(integration)
- critical(security review)
- critical(launch)

### slack(?K, ?L)

- slack(requirements, 0)
- slack(architecture, 0)
- slack(api, 5)
- slack(database, 0)
- slack(backend, 0)
- slack(frontend, 6)
- slack(authentication, 7)
- slack(integration, 0)
- slack(security review, 0)
- slack(load test, 1)
- slack(launch, 0)

### onward(?K, ?L, ?M)

- onward(0, requirements, 2)
- onward(0, architecture, 3)
- onward(0, api, 2)
- onward(0, database, 4)
- onward(0, backend, 6)
- onward(0, frontend, 5)
- onward(0, authentication, 3)
- onward(0, integration, 4)
- onward(0, security review, 3)
- onward(0, load test, 2)
- onward(0, launch, 1)
- onward(1, requirements, 5)
- onward(1, requirements, 4)
- onward(1, architecture, 7)
- onward(1, api, 8)
- onward(1, database, 10)
- onward(1, api, 7)
- onward(1, architecture, 6)
- onward(1, backend, 10)
- onward(1, frontend, 9)
- onward(1, authentication, 7)
- onward(1, integration, 7)
- onward(1, integration, 6)
- onward(1, security review, 4)
- onward(1, load test, 3)
- onward(2, requirements, 9)
- onward(2, requirements, 10)
- onward(2, architecture, 13)
- onward(2, requirements, 8)
- onward(2, api, 12)
- onward(2, database, 14)
- onward(2, api, 11)
- onward(2, architecture, 10)
- onward(2, backend, 13)
- onward(2, frontend, 12)
- onward(2, authentication, 10)
- onward(2, backend, 12)
- onward(2, frontend, 11)
- onward(2, authentication, 9)
- onward(2, integration, 8)
- onward(2, integration, 7)
- onward(3, requirements, 15)
- onward(3, requirements, 14)
- onward(3, architecture, 17)
- onward(3, requirements, 13)
- onward(3, requirements, 12)
- onward(3, api, 15)
- onward(3, database, 17)
- onward(3, api, 14)
- onward(3, architecture, 13)
- onward(3, database, 16)
- onward(3, api, 13)
- onward(3, architecture, 12)
- onward(3, backend, 14)
- onward(3, frontend, 13)
- onward(3, authentication, 11)
- onward(3, backend, 13)
- onward(3, frontend, 12)
- onward(3, authentication, 10)
- onward(4, requirements, 19)
- onward(4, requirements, 17)
- onward(4, architecture, 20)
- onward(4, requirements, 16)
- onward(4, requirements, 15)
- onward(4, architecture, 19)
- onward(4, requirements, 14)
- onward(4, api, 16)
- onward(4, database, 18)
- onward(4, api, 15)
- onward(4, architecture, 14)
- onward(4, database, 17)
- onward(4, api, 14)
- onward(4, architecture, 13)
- onward(5, requirements, 22)
- onward(5, requirements, 21)
- onward(5, requirements, 18)
- onward(5, architecture, 21)
- onward(5, requirements, 17)
- onward(5, requirements, 16)
- onward(5, architecture, 20)
- onward(5, requirements, 15)
- onward(6, requirements, 23)
- onward(6, requirements, 22)

### question 4(?K, ?L)

- question 4(requirements, 0)
- question 4(architecture, 0)
- question 4(api, 5)
- question 4(database, 0)
- question 4(backend, 0)
- question 4(frontend, 6)
- question 4(authentication, 7)
- question 4(integration, 0)
- question 4(security review, 0)
- question 4(load test, 1)
- question 4(launch, 0)

### check 1 holds(?K, ?L, ?M)

- check 1 holds(requirements, 0, 2)
- check 1 holds(architecture, 2, 5)
- check 1 holds(api, 2, 4)
- check 1 holds(database, 5, 9)
- check 1 holds(backend, 9, 15)
- check 1 holds(frontend, 4, 9)
- check 1 holds(authentication, 5, 8)
- check 1 holds(integration, 15, 19)
- check 1 holds(security review, 19, 22)
- check 1 holds(load test, 19, 21)
- check 1 holds(launch, 22, 23)

### overlap(?K, ?L)

No answers.

### check 1 fails(?K, ?L, ?M)

No answers.

### check 2 holds(?K)

- check 2 holds(23)

### check 2 fails(?K)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(requirements, 0, 2)
- question 1(architecture, 2, 5)
- question 1(api, 2, 4)
- question 1(database, 5, 9)
- question 1(backend, 9, 15)
- question 1(frontend, 4, 9)
- question 1(authentication, 5, 8)
- question 1(integration, 15, 19)
- question 1(security review, 19, 22)
- question 1(load test, 19, 21)
- question 1(launch, 22, 23)

### plan(?D, ?E, ?F)

- plan(requirements, 0, 2)
- plan(architecture, 2, 5)
- plan(api, 2, 4)
- plan(database, 5, 9)
- plan(backend, 9, 15)
- plan(frontend, 4, 9)
- plan(authentication, 5, 8)
- plan(integration, 15, 19)
- plan(security review, 19, 22)
- plan(load test, 19, 21)
- plan(launch, 22, 23)

### before(?G, requirements, ?H)

- before(0, requirements, 0)

### md:ordered(0)

Yes.

### md:number(0)

Yes.

### md:max(\[0\], ?I)

- md:max(\[0\], 0)

### md:number(2)

Yes.

### md:is(?J, md:native(`add(0, 2)`, \[0, 2\]))

- md:is(2, md:native(`add(0, 2)`, \[0, 2\]))

### md:eval(md:native(`add(0, 2)`, \[0, 2\]), ?K)

- md:eval(md:native(`add(0, 2)`, \[0, 2\]), 2)

### md:all\_native(\[0, 2\])

Yes.

### md:all\_native("\[\]")

Yes.

### before(?G, architecture, ?H)

- before(0, architecture, 0)
- before(1, architecture, 2)

### md:ordered(2)

Yes.

### md:max(\[0, 2\], ?I)

- md:max(\[0, 2\], 2)

### md:number(3)

Yes.

### md:is(?J, md:native(`add(2, 3)`, \[2, 3\]))

- md:is(5, md:native(`add(2, 3)`, \[2, 3\]))

### md:eval(md:native(`add(2, 3)`, \[2, 3\]), ?L)

- md:eval(md:native(`add(2, 3)`, \[2, 3\]), 5)

### md:all\_native(\[2, 3\])

Yes.

### before(?G, api, ?H)

- before(0, api, 0)
- before(1, api, 2)

### md:is(?J, md:native(`add(2, 2)`, \[2, 2\]))

- md:is(4, md:native(`add(2, 2)`, \[2, 2\]))

### md:eval(md:native(`add(2, 2)`, \[2, 2\]), ?M)

- md:eval(md:native(`add(2, 2)`, \[2, 2\]), 4)

### md:all\_native(\[2, 2\])

Yes.

### before(?G, database, ?H)

- before(0, database, 0)
- before(1, database, 3)
- before(2, database, 5)

### md:ordered(3)

Yes.

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:max(\[0, 3, 5\], ?I)

- md:max(\[0, 3, 5\], 5)

### md:number(4)

Yes.

### md:is(?J, md:native(`add(5, 4)`, \[5, 4\]))

- md:is(9, md:native(`add(5, 4)`, \[5, 4\]))

### md:eval(md:native(`add(5, 4)`, \[5, 4\]), ?N)

- md:eval(md:native(`add(5, 4)`, \[5, 4\]), 9)

### md:all\_native(\[5, 4\])

Yes.

### before(?G, backend, ?H)

- before(0, backend, 0)
- before(1, backend, 2)
- before(1, backend, 4)
- before(2, backend, 4)
- before(2, backend, 7)
- before(3, backend, 9)

### md:ordered(4)

Yes.

### md:ordered(7)

Yes.

### md:number(7)

Yes.

### md:ordered(9)

Yes.

### md:number(9)

Yes.

### md:max(\[0, 2, 4, 4, 7, 9\], ?I)

- md:max(\[0, 2, 4, 4, 7, 9\], 9)

### md:number(6)

Yes.

### md:is(?J, md:native(`add(9, 6)`, \[9, 6\]))

- md:is(15, md:native(`add(9, 6)`, \[9, 6\]))

### md:eval(md:native(`add(9, 6)`, \[9, 6\]), ?O)

- md:eval(md:native(`add(9, 6)`, \[9, 6\]), 15)

### md:all\_native(\[9, 6\])

Yes.

### before(?G, frontend, ?H)

- before(0, frontend, 0)
- before(1, frontend, 2)
- before(2, frontend, 4)

### md:max(\[0, 2, 4\], ?I)

- md:max(\[0, 2, 4\], 4)

### md:is(?J, md:native(`add(4, 5)`, \[4, 5\]))

- md:is(9, md:native(`add(4, 5)`, \[4, 5\]))

### md:eval(md:native(`add(4, 5)`, \[4, 5\]), ?P)

- md:eval(md:native(`add(4, 5)`, \[4, 5\]), 9)

### md:all\_native(\[4, 5\])

Yes.

### before(?G, authentication, ?H)

- before(0, authentication, 0)
- before(1, authentication, 3)
- before(2, authentication, 5)

### md:is(?J, md:native(`add(5, 3)`, \[5, 3\]))

- md:is(8, md:native(`add(5, 3)`, \[5, 3\]))

### md:eval(md:native(`add(5, 3)`, \[5, 3\]), ?Q)

- md:eval(md:native(`add(5, 3)`, \[5, 3\]), 8)

### md:all\_native(\[5, 3\])

Yes.

### before(?G, integration, ?H)

- before(0, integration, 0)
- before(1, integration, 6)
- before(1, integration, 5)
- before(1, integration, 3)
- before(2, integration, 6)
- before(2, integration, 8)
- before(2, integration, 7)
- before(2, integration, 10)
- before(3, integration, 8)
- before(3, integration, 10)
- before(3, integration, 9)
- before(3, integration, 13)
- before(4, integration, 15)

### md:ordered(6)

Yes.

### md:ordered(8)

Yes.

### md:number(8)

Yes.

### md:ordered(10)

Yes.

### md:number(10)

Yes.

### md:ordered(13)

Yes.

### md:number(13)

Yes.

### md:ordered(15)

Yes.

### md:number(15)

Yes.

### md:max(\[0, 3, 5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], ?I)

- md:max(\[0, 3, 5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], 15)

### md:is(?J, md:native(`add(15, 4)`, \[15, 4\]))

- md:is(19, md:native(`add(15, 4)`, \[15, 4\]))

### md:eval(md:native(`add(15, 4)`, \[15, 4\]), ?R)

- md:eval(md:native(`add(15, 4)`, \[15, 4\]), 19)

### md:all\_native(\[15, 4\])

Yes.

### before(?G, security review, ?H)

- before(0, security review, 0)
- before(1, security review, 4)
- before(2, security review, 10)
- before(2, security review, 9)
- before(2, security review, 7)
- before(3, security review, 10)
- before(3, security review, 12)
- before(3, security review, 11)
- before(3, security review, 14)
- before(4, security review, 12)
- before(4, security review, 14)
- before(4, security review, 13)
- before(4, security review, 17)
- before(5, security review, 19)

### md:ordered(12)

Yes.

### md:number(12)

Yes.

### md:ordered(11)

Yes.

### md:number(11)

Yes.

### md:ordered(14)

Yes.

### md:number(14)

Yes.

### md:ordered(17)

Yes.

### md:number(17)

Yes.

### md:ordered(19)

Yes.

### md:number(19)

Yes.

### md:max(\[0, 4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], ?I)

- md:max(\[0, 4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 19)

### md:is(?J, md:native(`add(19, 3)`, \[19, 3\]))

- md:is(22, md:native(`add(19, 3)`, \[19, 3\]))

### md:eval(md:native(`add(19, 3)`, \[19, 3\]), ?S)

- md:eval(md:native(`add(19, 3)`, \[19, 3\]), 22)

### md:all\_native(\[19, 3\])

Yes.

### before(?G, load test, ?H)

- before(0, load test, 0)
- before(1, load test, 4)
- before(2, load test, 10)
- before(2, load test, 9)
- before(2, load test, 7)
- before(3, load test, 10)
- before(3, load test, 12)
- before(3, load test, 11)
- before(3, load test, 14)
- before(4, load test, 12)
- before(4, load test, 14)
- before(4, load test, 13)
- before(4, load test, 17)
- before(5, load test, 19)

### md:is(?J, md:native(`add(19, 2)`, \[19, 2\]))

- md:is(21, md:native(`add(19, 2)`, \[19, 2\]))

### md:eval(md:native(`add(19, 2)`, \[19, 2\]), ?T)

- md:eval(md:native(`add(19, 2)`, \[19, 2\]), 21)

### md:all\_native(\[19, 2\])

Yes.

### before(?G, launch, ?H)

- before(0, launch, 0)
- before(1, launch, 3)
- before(1, launch, 2)
- before(2, launch, 7)
- before(2, launch, 6)
- before(3, launch, 13)
- before(3, launch, 12)
- before(3, launch, 11)
- before(3, launch, 10)
- before(3, launch, 9)
- before(4, launch, 13)
- before(4, launch, 12)
- before(4, launch, 15)
- before(4, launch, 14)
- before(4, launch, 17)
- before(4, launch, 16)
- before(5, launch, 15)
- before(5, launch, 14)
- before(5, launch, 17)
- before(5, launch, 16)
- before(5, launch, 20)
- before(5, launch, 19)
- before(6, launch, 22)
- before(6, launch, 21)

### md:ordered(16)

Yes.

### md:number(16)

Yes.

### md:ordered(20)

Yes.

### md:number(20)

Yes.

### md:ordered(22)

Yes.

### md:number(22)

Yes.

### md:ordered(21)

Yes.

### md:number(21)

Yes.

### md:max(\[0, 2, 3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?I)

- md:max(\[0, 2, 3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 22)

### md:number(1)

Yes.

### md:is(?J, md:native(`add(22, 1)`, \[22, 1\]))

- md:is(23, md:native(`add(22, 1)`, \[22, 1\]))

### md:eval(md:native(`add(22, 1)`, \[22, 1\]), ?U)

- md:eval(md:native(`add(22, 1)`, \[22, 1\]), 23)

### md:all\_native(\[22, 1\])

Yes.

### md:furthest(max, \[2, 3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 0, ?V)

- md:furthest(max, \[2, 3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 0, 22)

### md:run(max, \[2, 3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?W, ?X)

No answers.

### md:further(max, 2, 0, ?Y)

- md:further(max, 2, 0, 2)

### md:apply(max, \[2, 0\], ?Z)

- md:apply(max, \[2, 0\], 2)

### md:calculate(max, \[2, 0\], ?A1)

- md:calculate(max, \[2, 0\], 2)

### md:order(2, 0, ?B1)

- md:order(2, 0, "\>")

### md:srl\_compare(2, 0, ?C1)

- md:srl\_compare(2, 0, "\>")

### md:furthest(max, \[3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 2, ?D1)

- md:furthest(max, \[3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 2, 22)

### md:run(max, \[3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?E1, ?F1)

No answers.

### md:further(max, 3, 2, ?G1)

- md:further(max, 3, 2, 3)

### md:apply(max, \[3, 2\], ?H1)

- md:apply(max, \[3, 2\], 3)

### md:calculate(max, \[3, 2\], ?I1)

- md:calculate(max, \[3, 2\], 3)

### md:order(3, 2, ?J1)

- md:order(3, 2, "\>")

### md:srl\_compare(3, 2, ?K1)

- md:srl\_compare(3, 2, "\>")

### md:furthest(max, \[6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 3, ?L1)

- md:furthest(max, \[6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 3, 22)

### md:run(max, \[6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?M1, ?N1)

No answers.

### md:further(max, 6, 3, ?O1)

- md:further(max, 6, 3, 6)

### md:apply(max, \[6, 3\], ?P1)

- md:apply(max, \[6, 3\], 6)

### md:calculate(max, \[6, 3\], ?Q1)

- md:calculate(max, \[6, 3\], 6)

### md:order(6, 3, ?R1)

- md:order(6, 3, "\>")

### md:srl\_compare(6, 3, ?S1)

- md:srl\_compare(6, 3, "\>")

### md:furthest(max, \[7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 6, ?T1)

- md:furthest(max, \[7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 6, 22)

### md:run(max, \[7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?U1, ?V1)

No answers.

### md:further(max, 7, 6, ?W1)

- md:further(max, 7, 6, 7)

### md:apply(max, \[7, 6\], ?X1)

- md:apply(max, \[7, 6\], 7)

### md:calculate(max, \[7, 6\], ?Y1)

- md:calculate(max, \[7, 6\], 7)

### md:order(7, 6, ?Z1)

- md:order(7, 6, "\>")

### md:srl\_compare(7, 6, ?A2)

- md:srl\_compare(7, 6, "\>")

### md:furthest(max, \[9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 7, ?B2)

- md:furthest(max, \[9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 7, 22)

### md:run(max, \[9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?C2, ?D2)

No answers.

### md:further(max, 9, 7, ?E2)

- md:further(max, 9, 7, 9)

### md:apply(max, \[9, 7\], ?F2)

- md:apply(max, \[9, 7\], 9)

### md:calculate(max, \[9, 7\], ?G2)

- md:calculate(max, \[9, 7\], 9)

### md:order(9, 7, ?H2)

- md:order(9, 7, "\>")

### md:srl\_compare(9, 7, ?I2)

- md:srl\_compare(9, 7, "\>")

### md:furthest(max, \[10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 9, ?J2)

- md:furthest(max, \[10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 9, 22)

### md:run(max, \[10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?K2, ?L2)

No answers.

### md:further(max, 10, 9, ?M2)

- md:further(max, 10, 9, 10)

### md:apply(max, \[10, 9\], ?N2)

- md:apply(max, \[10, 9\], 10)

### md:calculate(max, \[10, 9\], ?O2)

- md:calculate(max, \[10, 9\], 10)

### md:order(10, 9, ?P2)

- md:order(10, 9, "\>")

### md:srl\_compare(10, 9, ?Q2)

- md:srl\_compare(10, 9, "\>")

### md:furthest(max, \[11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 10, ?R2)

- md:furthest(max, \[11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 10, 22)

### md:run(max, \[11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?S2, ?T2)

No answers.

### md:further(max, 11, 10, ?U2)

- md:further(max, 11, 10, 11)

### md:apply(max, \[11, 10\], ?V2)

- md:apply(max, \[11, 10\], 11)

### md:calculate(max, \[11, 10\], ?W2)

- md:calculate(max, \[11, 10\], 11)

### md:order(11, 10, ?X2)

- md:order(11, 10, "\>")

### md:srl\_compare(11, 10, ?Y2)

- md:srl\_compare(11, 10, "\>")

### md:furthest(max, \[12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 11, ?Z2)

- md:furthest(max, \[12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 11, 22)

### md:run(max, \[12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?A3, ?B3)

No answers.

### md:further(max, 12, 11, ?C3)

- md:further(max, 12, 11, 12)

### md:apply(max, \[12, 11\], ?D3)

- md:apply(max, \[12, 11\], 12)

### md:calculate(max, \[12, 11\], ?E3)

- md:calculate(max, \[12, 11\], 12)

### md:order(12, 11, ?F3)

- md:order(12, 11, "\>")

### md:srl\_compare(12, 11, ?G3)

- md:srl\_compare(12, 11, "\>")

### md:furthest(max, \[12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 12, ?H3)

- md:furthest(max, \[12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 12, 22)

### md:run(max, \[12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?I3, ?J3)

No answers.

### md:further(max, 12, 12, ?K3)

- md:further(max, 12, 12, 12)

### md:apply(max, \[12, 12\], ?L3)

- md:apply(max, \[12, 12\], 12)

### md:calculate(max, \[12, 12\], ?M3)

- md:calculate(max, \[12, 12\], 12)

### md:order(12, 12, ?N3)

- md:order(12, 12, "=")

### md:srl\_compare(12, 12, ?O3)

- md:srl\_compare(12, 12, "=")

### md:furthest(max, \[13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 12, ?P3)

- md:furthest(max, \[13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 12, 22)

### md:run(max, \[13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?Q3, ?R3)

No answers.

### md:further(max, 13, 12, ?S3)

- md:further(max, 13, 12, 13)

### md:apply(max, \[13, 12\], ?T3)

- md:apply(max, \[13, 12\], 13)

### md:calculate(max, \[13, 12\], ?U3)

- md:calculate(max, \[13, 12\], 13)

### md:order(13, 12, ?V3)

- md:order(13, 12, "\>")

### md:srl\_compare(13, 12, ?W3)

- md:srl\_compare(13, 12, "\>")

### md:furthest(max, \[13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 13, ?X3)

- md:furthest(max, \[13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 13, 22)

### md:run(max, \[13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?Y3, ?Z3)

No answers.

### md:further(max, 13, 13, ?A4)

- md:further(max, 13, 13, 13)

### md:apply(max, \[13, 13\], ?B4)

- md:apply(max, \[13, 13\], 13)

### md:calculate(max, \[13, 13\], ?C4)

- md:calculate(max, \[13, 13\], 13)

### md:order(13, 13, ?D4)

- md:order(13, 13, "=")

### md:srl\_compare(13, 13, ?E4)

- md:srl\_compare(13, 13, "=")

### md:furthest(max, \[14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 13, ?F4)

- md:furthest(max, \[14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 13, 22)

### md:run(max, \[14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?G4, ?H4)

No answers.

### md:further(max, 14, 13, ?I4)

- md:further(max, 14, 13, 14)

### md:apply(max, \[14, 13\], ?J4)

- md:apply(max, \[14, 13\], 14)

### md:calculate(max, \[14, 13\], ?K4)

- md:calculate(max, \[14, 13\], 14)

### md:order(14, 13, ?L4)

- md:order(14, 13, "\>")

### md:srl\_compare(14, 13, ?M4)

- md:srl\_compare(14, 13, "\>")

### md:furthest(max, \[14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 14, ?N4)

- md:furthest(max, \[14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 14, 22)

### md:run(max, \[14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?O4, ?P4)

No answers.

### md:further(max, 14, 14, ?Q4)

- md:further(max, 14, 14, 14)

### md:apply(max, \[14, 14\], ?R4)

- md:apply(max, \[14, 14\], 14)

### md:calculate(max, \[14, 14\], ?S4)

- md:calculate(max, \[14, 14\], 14)

### md:order(14, 14, ?T4)

- md:order(14, 14, "=")

### md:srl\_compare(14, 14, ?U4)

- md:srl\_compare(14, 14, "=")

### md:furthest(max, \[15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 14, ?V4)

- md:furthest(max, \[15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 14, 22)

### md:run(max, \[15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], ?W4, ?X4)

No answers.

### md:further(max, 15, 14, ?Y4)

- md:further(max, 15, 14, 15)

### md:apply(max, \[15, 14\], ?Z4)

- md:apply(max, \[15, 14\], 15)

### md:calculate(max, \[15, 14\], ?A5)

- md:calculate(max, \[15, 14\], 15)

### md:order(15, 14, ?B5)

- md:order(15, 14, "\>")

### md:srl\_compare(15, 14, ?C5)

- md:srl\_compare(15, 14, "\>")

### md:furthest(max, \[15, 16, 16, 17, 17, 19, 20, 21, 22\], 15, ?D5)

- md:furthest(max, \[15, 16, 16, 17, 17, 19, 20, 21, 22\], 15, 22)

### md:run(max, \[15, 16, 16, 17, 17, 19, 20, 21, 22\], ?E5, ?F5)

No answers.

### md:further(max, 15, 15, ?G5)

- md:further(max, 15, 15, 15)

### md:apply(max, \[15, 15\], ?H5)

- md:apply(max, \[15, 15\], 15)

### md:calculate(max, \[15, 15\], ?I5)

- md:calculate(max, \[15, 15\], 15)

### md:order(15, 15, ?J5)

- md:order(15, 15, "=")

### md:srl\_compare(15, 15, ?K5)

- md:srl\_compare(15, 15, "=")

### md:furthest(max, \[16, 16, 17, 17, 19, 20, 21, 22\], 15, ?L5)

- md:furthest(max, \[16, 16, 17, 17, 19, 20, 21, 22\], 15, 22)

### md:run(max, \[16, 16, 17, 17, 19, 20, 21, 22\], ?M5, ?N5)

No answers.

### md:further(max, 16, 15, ?O5)

- md:further(max, 16, 15, 16)

### md:apply(max, \[16, 15\], ?P5)

- md:apply(max, \[16, 15\], 16)

### md:calculate(max, \[16, 15\], ?Q5)

- md:calculate(max, \[16, 15\], 16)

### md:order(16, 15, ?R5)

- md:order(16, 15, "\>")

### md:srl\_compare(16, 15, ?S5)

- md:srl\_compare(16, 15, "\>")

### md:furthest(max, \[16, 17, 17, 19, 20, 21, 22\], 16, ?T5)

- md:furthest(max, \[16, 17, 17, 19, 20, 21, 22\], 16, 22)

### md:run(max, \[16, 17, 17, 19, 20, 21, 22\], ?U5, ?V5)

No answers.

### md:further(max, 16, 16, ?W5)

- md:further(max, 16, 16, 16)

### md:apply(max, \[16, 16\], ?X5)

- md:apply(max, \[16, 16\], 16)

### md:calculate(max, \[16, 16\], ?Y5)

- md:calculate(max, \[16, 16\], 16)

### md:order(16, 16, ?Z5)

- md:order(16, 16, "=")

### md:srl\_compare(16, 16, ?A6)

- md:srl\_compare(16, 16, "=")

### md:furthest(max, \[17, 17, 19, 20, 21, 22\], 16, ?B6)

- md:furthest(max, \[17, 17, 19, 20, 21, 22\], 16, 22)

### md:run(max, \[17, 17, 19, 20, 21, 22\], ?C6, ?D6)

No answers.

### md:further(max, 17, 16, ?E6)

- md:further(max, 17, 16, 17)

### md:apply(max, \[17, 16\], ?F6)

- md:apply(max, \[17, 16\], 17)

### md:calculate(max, \[17, 16\], ?G6)

- md:calculate(max, \[17, 16\], 17)

### md:order(17, 16, ?H6)

- md:order(17, 16, "\>")

### md:srl\_compare(17, 16, ?I6)

- md:srl\_compare(17, 16, "\>")

### md:furthest(max, \[17, 19, 20, 21, 22\], 17, ?J6)

- md:furthest(max, \[17, 19, 20, 21, 22\], 17, 22)

### md:run(max, \[17, 19, 20, 21, 22\], ?K6, ?L6)

No answers.

### md:further(max, 17, 17, ?M6)

- md:further(max, 17, 17, 17)

### md:apply(max, \[17, 17\], ?N6)

- md:apply(max, \[17, 17\], 17)

### md:calculate(max, \[17, 17\], ?O6)

- md:calculate(max, \[17, 17\], 17)

### md:order(17, 17, ?P6)

- md:order(17, 17, "=")

### md:srl\_compare(17, 17, ?Q6)

- md:srl\_compare(17, 17, "=")

### md:furthest(max, \[19, 20, 21, 22\], 17, ?R6)

- md:furthest(max, \[19, 20, 21, 22\], 17, 22)

### md:run(max, \[19, 20, 21, 22\], ?S6, ?T6)

No answers.

### md:further(max, 19, 17, ?U6)

- md:further(max, 19, 17, 19)

### md:apply(max, \[19, 17\], ?V6)

- md:apply(max, \[19, 17\], 19)

### md:calculate(max, \[19, 17\], ?W6)

- md:calculate(max, \[19, 17\], 19)

### md:order(19, 17, ?X6)

- md:order(19, 17, "\>")

### md:srl\_compare(19, 17, ?Y6)

- md:srl\_compare(19, 17, "\>")

### md:furthest(max, \[20, 21, 22\], 19, ?Z6)

- md:furthest(max, \[20, 21, 22\], 19, 22)

### md:run(max, \[20, 21, 22\], ?A7, ?B7)

No answers.

### md:further(max, 20, 19, ?C7)

- md:further(max, 20, 19, 20)

### md:apply(max, \[20, 19\], ?D7)

- md:apply(max, \[20, 19\], 20)

### md:calculate(max, \[20, 19\], ?E7)

- md:calculate(max, \[20, 19\], 20)

### md:order(20, 19, ?F7)

- md:order(20, 19, "\>")

### md:srl\_compare(20, 19, ?G7)

- md:srl\_compare(20, 19, "\>")

### md:furthest(max, \[21, 22\], 20, ?H7)

- md:furthest(max, \[21, 22\], 20, 22)

### md:run(max, \[21, 22\], ?I7, ?J7)

No answers.

### md:further(max, 21, 20, ?K7)

- md:further(max, 21, 20, 21)

### md:apply(max, \[21, 20\], ?L7)

- md:apply(max, \[21, 20\], 21)

### md:calculate(max, \[21, 20\], ?M7)

- md:calculate(max, \[21, 20\], 21)

### md:order(21, 20, ?N7)

- md:order(21, 20, "\>")

### md:srl\_compare(21, 20, ?O7)

- md:srl\_compare(21, 20, "\>")

### md:furthest(max, \[22\], 21, ?P7)

- md:furthest(max, \[22\], 21, 22)

### md:run(max, \[22\], ?Q7, ?R7)

No answers.

### md:further(max, 22, 21, ?S7)

- md:further(max, 22, 21, 22)

### md:apply(max, \[22, 21\], ?T7)

- md:apply(max, \[22, 21\], 22)

### md:calculate(max, \[22, 21\], ?U7)

- md:calculate(max, \[22, 21\], 22)

### md:order(22, 21, ?V7)

- md:order(22, 21, "\>")

### md:srl\_compare(22, 21, ?W7)

- md:srl\_compare(22, 21, "\>")

### md:furthest(max, "\[\]", 22, ?X7)

- md:furthest(max, "\[\]", 22, 22)

### md:furthest(max, \[4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 0, ?Y7)

- md:furthest(max, \[4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 0, 19)

### md:run(max, \[4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], ?Z7, ?A8)

No answers.

### md:further(max, 4, 0, ?B8)

- md:further(max, 4, 0, 4)

### md:apply(max, \[4, 0\], ?C8)

- md:apply(max, \[4, 0\], 4)

### md:calculate(max, \[4, 0\], ?D8)

- md:calculate(max, \[4, 0\], 4)

### md:order(4, 0, ?E8)

- md:order(4, 0, "\>")

### md:srl\_compare(4, 0, ?F8)

- md:srl\_compare(4, 0, "\>")

### md:furthest(max, \[7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 4, ?G8)

- md:furthest(max, \[7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 4, 19)

### md:run(max, \[7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], ?H8, ?I8)

No answers.

### md:further(max, 7, 4, ?J8)

- md:further(max, 7, 4, 7)

### md:apply(max, \[7, 4\], ?K8)

- md:apply(max, \[7, 4\], 7)

### md:calculate(max, \[7, 4\], ?L8)

- md:calculate(max, \[7, 4\], 7)

### md:order(7, 4, ?M8)

- md:order(7, 4, "\>")

### md:srl\_compare(7, 4, ?N8)

- md:srl\_compare(7, 4, "\>")

### md:furthest(max, \[9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 7, ?O8)

- md:furthest(max, \[9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 7, 19)

### md:run(max, \[9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], ?P8, ?Q8)

No answers.

### md:furthest(max, \[10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 9, ?R8)

- md:furthest(max, \[10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 9, 19)

### md:run(max, \[10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], ?S8, ?T8)

No answers.

### md:furthest(max, \[10, 11, 12, 12, 13, 14, 14, 17, 19\], 10, ?U8)

- md:furthest(max, \[10, 11, 12, 12, 13, 14, 14, 17, 19\], 10, 19)

### md:run(max, \[10, 11, 12, 12, 13, 14, 14, 17, 19\], ?V8, ?W8)

No answers.

### md:further(max, 10, 10, ?X8)

- md:further(max, 10, 10, 10)

### md:apply(max, \[10, 10\], ?Y8)

- md:apply(max, \[10, 10\], 10)

### md:calculate(max, \[10, 10\], ?Z8)

- md:calculate(max, \[10, 10\], 10)

### md:order(10, 10, ?A9)

- md:order(10, 10, "=")

### md:srl\_compare(10, 10, ?B9)

- md:srl\_compare(10, 10, "=")

### md:furthest(max, \[11, 12, 12, 13, 14, 14, 17, 19\], 10, ?C9)

- md:furthest(max, \[11, 12, 12, 13, 14, 14, 17, 19\], 10, 19)

### md:run(max, \[11, 12, 12, 13, 14, 14, 17, 19\], ?D9, ?E9)

No answers.

### md:furthest(max, \[12, 12, 13, 14, 14, 17, 19\], 11, ?F9)

- md:furthest(max, \[12, 12, 13, 14, 14, 17, 19\], 11, 19)

### md:run(max, \[12, 12, 13, 14, 14, 17, 19\], ?G9, ?H9)

No answers.

### md:furthest(max, \[12, 13, 14, 14, 17, 19\], 12, ?I9)

- md:furthest(max, \[12, 13, 14, 14, 17, 19\], 12, 19)

### md:run(max, \[12, 13, 14, 14, 17, 19\], ?J9, ?K9)

No answers.

### md:furthest(max, \[13, 14, 14, 17, 19\], 12, ?L9)

- md:furthest(max, \[13, 14, 14, 17, 19\], 12, 19)

### md:run(max, \[13, 14, 14, 17, 19\], ?M9, ?N9)

No answers.

### md:furthest(max, \[14, 14, 17, 19\], 13, ?O9)

- md:furthest(max, \[14, 14, 17, 19\], 13, 19)

### md:run(max, \[14, 14, 17, 19\], ?P9, ?Q9)

No answers.

### md:furthest(max, \[14, 17, 19\], 14, ?R9)

- md:furthest(max, \[14, 17, 19\], 14, 19)

### md:run(max, \[14, 17, 19\], ?S9, ?T9)

No answers.

### md:furthest(max, \[17, 19\], 14, ?U9)

- md:furthest(max, \[17, 19\], 14, 19)

### md:run(max, \[17, 19\], ?V9, ?W9)

No answers.

### md:further(max, 17, 14, ?X9)

- md:further(max, 17, 14, 17)

### md:apply(max, \[17, 14\], ?Y9)

- md:apply(max, \[17, 14\], 17)

### md:calculate(max, \[17, 14\], ?Z9)

- md:calculate(max, \[17, 14\], 17)

### md:order(17, 14, ?A10)

- md:order(17, 14, "\>")

### md:srl\_compare(17, 14, ?B10)

- md:srl\_compare(17, 14, "\>")

### md:furthest(max, \[19\], 17, ?C10)

- md:furthest(max, \[19\], 17, 19)

### md:run(max, \[19\], ?D10, ?E10)

No answers.

### md:furthest(max, "\[\]", 19, ?F10)

- md:furthest(max, "\[\]", 19, 19)

### md:furthest(max, \[3, 5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], 0, ?G10)

- md:furthest(max, \[3, 5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], 0, 15)

### md:run(max, \[3, 5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], ?H10, ?I10)

No answers.

### md:further(max, 3, 0, ?J10)

- md:further(max, 3, 0, 3)

### md:apply(max, \[3, 0\], ?K10)

- md:apply(max, \[3, 0\], 3)

### md:calculate(max, \[3, 0\], ?L10)

- md:calculate(max, \[3, 0\], 3)

### md:order(3, 0, ?M10)

- md:order(3, 0, "\>")

### md:srl\_compare(3, 0, ?N10)

- md:srl\_compare(3, 0, "\>")

### md:furthest(max, \[5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], 3, ?O10)

- md:furthest(max, \[5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], 3, 15)

### md:run(max, \[5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], ?P10, ?Q10)

No answers.

### md:further(max, 5, 3, ?R10)

- md:further(max, 5, 3, 5)

### md:apply(max, \[5, 3\], ?S10)

- md:apply(max, \[5, 3\], 5)

### md:calculate(max, \[5, 3\], ?T10)

- md:calculate(max, \[5, 3\], 5)

### md:order(5, 3, ?U10)

- md:order(5, 3, "\>")

### md:srl\_compare(5, 3, ?V10)

- md:srl\_compare(5, 3, "\>")

### md:furthest(max, \[6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], 5, ?W10)

- md:furthest(max, \[6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], 5, 15)

### md:run(max, \[6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], ?X10, ?Y10)

No answers.

### md:further(max, 6, 5, ?Z10)

- md:further(max, 6, 5, 6)

### md:apply(max, \[6, 5\], ?A11)

- md:apply(max, \[6, 5\], 6)

### md:calculate(max, \[6, 5\], ?B11)

- md:calculate(max, \[6, 5\], 6)

### md:order(6, 5, ?C11)

- md:order(6, 5, "\>")

### md:srl\_compare(6, 5, ?D11)

- md:srl\_compare(6, 5, "\>")

### md:furthest(max, \[6, 7, 8, 8, 9, 10, 10, 13, 15\], 6, ?E11)

- md:furthest(max, \[6, 7, 8, 8, 9, 10, 10, 13, 15\], 6, 15)

### md:run(max, \[6, 7, 8, 8, 9, 10, 10, 13, 15\], ?F11, ?G11)

No answers.

### md:further(max, 6, 6, ?H11)

- md:further(max, 6, 6, 6)

### md:apply(max, \[6, 6\], ?I11)

- md:apply(max, \[6, 6\], 6)

### md:calculate(max, \[6, 6\], ?J11)

- md:calculate(max, \[6, 6\], 6)

### md:order(6, 6, ?K11)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?L11)

- md:srl\_compare(6, 6, "=")

### md:furthest(max, \[7, 8, 8, 9, 10, 10, 13, 15\], 6, ?M11)

- md:furthest(max, \[7, 8, 8, 9, 10, 10, 13, 15\], 6, 15)

### md:run(max, \[7, 8, 8, 9, 10, 10, 13, 15\], ?N11, ?O11)

No answers.

### md:furthest(max, \[8, 8, 9, 10, 10, 13, 15\], 7, ?P11)

- md:furthest(max, \[8, 8, 9, 10, 10, 13, 15\], 7, 15)

### md:run(max, \[8, 8, 9, 10, 10, 13, 15\], ?Q11, ?R11)

No answers.

### md:further(max, 8, 7, ?S11)

- md:further(max, 8, 7, 8)

### md:apply(max, \[8, 7\], ?T11)

- md:apply(max, \[8, 7\], 8)

### md:calculate(max, \[8, 7\], ?U11)

- md:calculate(max, \[8, 7\], 8)

### md:order(8, 7, ?V11)

- md:order(8, 7, "\>")

### md:srl\_compare(8, 7, ?W11)

- md:srl\_compare(8, 7, "\>")

### md:furthest(max, \[8, 9, 10, 10, 13, 15\], 8, ?X11)

- md:furthest(max, \[8, 9, 10, 10, 13, 15\], 8, 15)

### md:run(max, \[8, 9, 10, 10, 13, 15\], ?Y11, ?Z11)

No answers.

### md:further(max, 8, 8, ?A12)

- md:further(max, 8, 8, 8)

### md:apply(max, \[8, 8\], ?B12)

- md:apply(max, \[8, 8\], 8)

### md:calculate(max, \[8, 8\], ?C12)

- md:calculate(max, \[8, 8\], 8)

### md:order(8, 8, ?D12)

- md:order(8, 8, "=")

### md:srl\_compare(8, 8, ?E12)

- md:srl\_compare(8, 8, "=")

### md:furthest(max, \[9, 10, 10, 13, 15\], 8, ?F12)

- md:furthest(max, \[9, 10, 10, 13, 15\], 8, 15)

### md:run(max, \[9, 10, 10, 13, 15\], ?G12, ?H12)

No answers.

### md:further(max, 9, 8, ?I12)

- md:further(max, 9, 8, 9)

### md:apply(max, \[9, 8\], ?J12)

- md:apply(max, \[9, 8\], 9)

### md:calculate(max, \[9, 8\], ?K12)

- md:calculate(max, \[9, 8\], 9)

### md:order(9, 8, ?L12)

- md:order(9, 8, "\>")

### md:srl\_compare(9, 8, ?M12)

- md:srl\_compare(9, 8, "\>")

### md:furthest(max, \[10, 10, 13, 15\], 9, ?N12)

- md:furthest(max, \[10, 10, 13, 15\], 9, 15)

### md:run(max, \[10, 10, 13, 15\], ?O12, ?P12)

No answers.

### md:furthest(max, \[10, 13, 15\], 10, ?Q12)

- md:furthest(max, \[10, 13, 15\], 10, 15)

### md:run(max, \[10, 13, 15\], ?R12, ?S12)

No answers.

### md:furthest(max, \[13, 15\], 10, ?T12)

- md:furthest(max, \[13, 15\], 10, 15)

### md:run(max, \[13, 15\], ?U12, ?V12)

No answers.

### md:further(max, 13, 10, ?W12)

- md:further(max, 13, 10, 13)

### md:apply(max, \[13, 10\], ?X12)

- md:apply(max, \[13, 10\], 13)

### md:calculate(max, \[13, 10\], ?Y12)

- md:calculate(max, \[13, 10\], 13)

### md:order(13, 10, ?Z12)

- md:order(13, 10, "\>")

### md:srl\_compare(13, 10, ?A13)

- md:srl\_compare(13, 10, "\>")

### md:furthest(max, \[15\], 13, ?B13)

- md:furthest(max, \[15\], 13, 15)

### md:run(max, \[15\], ?C13, ?D13)

No answers.

### md:further(max, 15, 13, ?E13)

- md:further(max, 15, 13, 15)

### md:apply(max, \[15, 13\], ?F13)

- md:apply(max, \[15, 13\], 15)

### md:calculate(max, \[15, 13\], ?G13)

- md:calculate(max, \[15, 13\], 15)

### md:order(15, 13, ?H13)

- md:order(15, 13, "\>")

### md:srl\_compare(15, 13, ?I13)

- md:srl\_compare(15, 13, "\>")

### md:furthest(max, "\[\]", 15, ?J13)

- md:furthest(max, "\[\]", 15, 15)

### md:furthest(max, \[2, 4\], 0, ?K13)

- md:furthest(max, \[2, 4\], 0, 4)

### md:run(max, \[2, 4\], ?L13, ?M13)

No answers.

### md:furthest(max, \[4\], 2, ?N13)

- md:furthest(max, \[4\], 2, 4)

### md:run(max, \[4\], ?O13, ?P13)

No answers.

### md:further(max, 4, 2, ?Q13)

- md:further(max, 4, 2, 4)

### md:apply(max, \[4, 2\], ?R13)

- md:apply(max, \[4, 2\], 4)

### md:calculate(max, \[4, 2\], ?S13)

- md:calculate(max, \[4, 2\], 4)

### md:order(4, 2, ?T13)

- md:order(4, 2, "\>")

### md:srl\_compare(4, 2, ?U13)

- md:srl\_compare(4, 2, "\>")

### md:furthest(max, "\[\]", 4, ?V13)

- md:furthest(max, "\[\]", 4, 4)

### md:furthest(max, \[2, 4, 4, 7, 9\], 0, ?W13)

- md:furthest(max, \[2, 4, 4, 7, 9\], 0, 9)

### md:run(max, \[2, 4, 4, 7, 9\], ?X13, ?Y13)

No answers.

### md:furthest(max, \[4, 4, 7, 9\], 2, ?Z13)

- md:furthest(max, \[4, 4, 7, 9\], 2, 9)

### md:run(max, \[4, 4, 7, 9\], ?A14, ?B14)

No answers.

### md:furthest(max, \[4, 7, 9\], 4, ?C14)

- md:furthest(max, \[4, 7, 9\], 4, 9)

### md:run(max, \[4, 7, 9\], ?D14, ?E14)

No answers.

### md:further(max, 4, 4, ?F14)

- md:further(max, 4, 4, 4)

### md:apply(max, \[4, 4\], ?G14)

- md:apply(max, \[4, 4\], 4)

### md:calculate(max, \[4, 4\], ?H14)

- md:calculate(max, \[4, 4\], 4)

### md:order(4, 4, ?I14)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?J14)

- md:srl\_compare(4, 4, "=")

### md:furthest(max, \[7, 9\], 4, ?K14)

- md:furthest(max, \[7, 9\], 4, 9)

### md:run(max, \[7, 9\], ?L14, ?M14)

No answers.

### md:furthest(max, \[9\], 7, ?N14)

- md:furthest(max, \[9\], 7, 9)

### md:run(max, \[9\], ?O14, ?P14)

No answers.

### md:furthest(max, "\[\]", 9, ?Q14)

- md:furthest(max, "\[\]", 9, 9)

### md:furthest(max, \[3, 5\], 0, ?R14)

- md:furthest(max, \[3, 5\], 0, 5)

### md:run(max, \[3, 5\], ?S14, ?T14)

No answers.

### md:furthest(max, \[5\], 3, ?U14)

- md:furthest(max, \[5\], 3, 5)

### md:run(max, \[5\], ?V14, ?W14)

No answers.

### md:furthest(max, "\[\]", 5, ?X14)

- md:furthest(max, "\[\]", 5, 5)

### md:furthest(max, \[2\], 0, ?Y14)

- md:furthest(max, \[2\], 0, 2)

### md:run(max, \[2\], ?Z14, ?A15)

No answers.

### md:furthest(max, "\[\]", 2, ?B15)

- md:furthest(max, "\[\]", 2, 2)

### md:furthest(max, "\[\]", 0, ?C15)

- md:furthest(max, "\[\]", 0, 0)

### before(?D15, ?E15, ?F15)

- before(0, requirements, 0)
- before(0, architecture, 0)
- before(0, api, 0)
- before(0, database, 0)
- before(0, backend, 0)
- before(0, frontend, 0)
- before(0, authentication, 0)
- before(0, integration, 0)
- before(0, security review, 0)
- before(0, load test, 0)
- before(0, launch, 0)
- before(1, architecture, 2)
- before(1, api, 2)
- before(1, database, 3)
- before(1, authentication, 3)
- before(1, backend, 2)
- before(1, frontend, 2)
- before(1, backend, 4)
- before(1, integration, 6)
- before(1, integration, 5)
- before(1, integration, 3)
- before(1, security review, 4)
- before(1, load test, 4)
- before(1, launch, 3)
- before(1, launch, 2)
- before(2, database, 5)
- before(2, authentication, 5)
- before(2, backend, 4)
- before(2, frontend, 4)
- before(2, backend, 7)
- before(2, integration, 6)
- before(2, integration, 8)
- before(2, integration, 7)
- before(2, integration, 10)
- before(2, security review, 10)
- before(2, load test, 10)
- before(2, security review, 9)
- before(2, load test, 9)
- before(2, security review, 7)
- before(2, load test, 7)
- before(2, launch, 7)
- before(2, launch, 6)
- before(3, backend, 9)
- before(3, integration, 8)
- before(3, integration, 10)
- before(3, integration, 9)
- before(3, integration, 13)
- before(3, security review, 10)
- before(3, load test, 10)
- before(3, security review, 12)
- before(3, load test, 12)
- before(3, security review, 11)
- before(3, load test, 11)
- before(3, security review, 14)
- before(3, load test, 14)
- before(3, launch, 13)
- before(3, launch, 12)
- before(3, launch, 11)
- before(3, launch, 10)
- before(3, launch, 9)
- before(4, integration, 15)
- before(4, security review, 12)
- before(4, load test, 12)
- before(4, security review, 14)
- before(4, load test, 14)
- before(4, security review, 13)
- before(4, load test, 13)
- before(4, security review, 17)
- before(4, load test, 17)
- before(4, launch, 13)
- before(4, launch, 12)
- before(4, launch, 15)
- before(4, launch, 14)
- before(4, launch, 17)
- before(4, launch, 16)
- before(5, security review, 19)
- before(5, load test, 19)
- before(5, launch, 15)
- before(5, launch, 14)
- before(5, launch, 17)
- before(5, launch, 16)
- before(5, launch, 20)
- before(5, launch, 19)
- before(6, launch, 22)
- before(6, launch, 21)

### md:is(?G15, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?H15)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:compare(le, 1, 11)

Yes.

### md:order(1, 11, ?I15)

- md:order(1, 11, "\<")

### md:srl\_compare(1, 11, ?J15)

- md:srl\_compare(1, 11, "\<")

### md:is(?K15, md:native(`add(0, 3)`, \[0, 3\]))

- md:is(3, md:native(`add(0, 3)`, \[0, 3\]))

### md:eval(md:native(`add(0, 3)`, \[0, 3\]), ?L15)

- md:eval(md:native(`add(0, 3)`, \[0, 3\]), 3)

### md:all\_native(\[0, 3\])

Yes.

### md:is(?K15, md:native(`add(0, 4)`, \[0, 4\]))

- md:is(4, md:native(`add(0, 4)`, \[0, 4\]))

### md:eval(md:native(`add(0, 4)`, \[0, 4\]), ?M15)

- md:eval(md:native(`add(0, 4)`, \[0, 4\]), 4)

### md:all\_native(\[0, 4\])

Yes.

### md:is(?K15, md:native(`add(0, 6)`, \[0, 6\]))

- md:is(6, md:native(`add(0, 6)`, \[0, 6\]))

### md:eval(md:native(`add(0, 6)`, \[0, 6\]), ?N15)

- md:eval(md:native(`add(0, 6)`, \[0, 6\]), 6)

### md:all\_native(\[0, 6\])

Yes.

### md:is(?K15, md:native(`add(0, 5)`, \[0, 5\]))

- md:is(5, md:native(`add(0, 5)`, \[0, 5\]))

### md:eval(md:native(`add(0, 5)`, \[0, 5\]), ?O15)

- md:eval(md:native(`add(0, 5)`, \[0, 5\]), 5)

### md:all\_native(\[0, 5\])

Yes.

### md:is(?G15, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?P15)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 11)

Yes.

### md:order(2, 11, ?Q15)

- md:order(2, 11, "\<")

### md:srl\_compare(2, 11, ?R15)

- md:srl\_compare(2, 11, "\<")

### md:is(?K15, md:native(`add(3, 4)`, \[3, 4\]))

- md:is(7, md:native(`add(3, 4)`, \[3, 4\]))

### md:eval(md:native(`add(3, 4)`, \[3, 4\]), ?S15)

- md:eval(md:native(`add(3, 4)`, \[3, 4\]), 7)

### md:all\_native(\[3, 4\])

Yes.

### md:is(?K15, md:native(`add(3, 3)`, \[3, 3\]))

- md:is(6, md:native(`add(3, 3)`, \[3, 3\]))

### md:eval(md:native(`add(3, 3)`, \[3, 3\]), ?T15)

- md:eval(md:native(`add(3, 3)`, \[3, 3\]), 6)

### md:all\_native(\[3, 3\])

Yes.

### md:is(?K15, md:native(`add(2, 6)`, \[2, 6\]))

- md:is(8, md:native(`add(2, 6)`, \[2, 6\]))

### md:eval(md:native(`add(2, 6)`, \[2, 6\]), ?U15)

- md:eval(md:native(`add(2, 6)`, \[2, 6\]), 8)

### md:all\_native(\[2, 6\])

Yes.

### md:is(?K15, md:native(`add(2, 5)`, \[2, 5\]))

- md:is(7, md:native(`add(2, 5)`, \[2, 5\]))

### md:eval(md:native(`add(2, 5)`, \[2, 5\]), ?V15)

- md:eval(md:native(`add(2, 5)`, \[2, 5\]), 7)

### md:all\_native(\[2, 5\])

Yes.

### md:is(?K15, md:native(`add(4, 6)`, \[4, 6\]))

- md:is(10, md:native(`add(4, 6)`, \[4, 6\]))

### md:eval(md:native(`add(4, 6)`, \[4, 6\]), ?W15)

- md:eval(md:native(`add(4, 6)`, \[4, 6\]), 10)

### md:all\_native(\[4, 6\])

Yes.

### md:is(?K15, md:native(`add(6, 4)`, \[6, 4\]))

- md:is(10, md:native(`add(6, 4)`, \[6, 4\]))

### md:eval(md:native(`add(6, 4)`, \[6, 4\]), ?X15)

- md:eval(md:native(`add(6, 4)`, \[6, 4\]), 10)

### md:all\_native(\[6, 4\])

Yes.

### md:is(?K15, md:native(`add(4, 3)`, \[4, 3\]))

- md:is(7, md:native(`add(4, 3)`, \[4, 3\]))

### md:eval(md:native(`add(4, 3)`, \[4, 3\]), ?Y15)

- md:eval(md:native(`add(4, 3)`, \[4, 3\]), 7)

### md:all\_native(\[4, 3\])

Yes.

### md:is(?K15, md:native(`add(4, 2)`, \[4, 2\]))

- md:is(6, md:native(`add(4, 2)`, \[4, 2\]))

### md:eval(md:native(`add(4, 2)`, \[4, 2\]), ?Z15)

- md:eval(md:native(`add(4, 2)`, \[4, 2\]), 6)

### md:all\_native(\[4, 2\])

Yes.

### md:is(?G15, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?A16)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 11)

Yes.

### md:order(3, 11, ?B16)

- md:order(3, 11, "\<")

### md:srl\_compare(3, 11, ?C16)

- md:srl\_compare(3, 11, "\<")

### md:is(?K15, md:native(`add(7, 6)`, \[7, 6\]))

- md:is(13, md:native(`add(7, 6)`, \[7, 6\]))

### md:eval(md:native(`add(7, 6)`, \[7, 6\]), ?D16)

- md:eval(md:native(`add(7, 6)`, \[7, 6\]), 13)

### md:all\_native(\[7, 6\])

Yes.

### md:is(?K15, md:native(`add(8, 4)`, \[8, 4\]))

- md:is(12, md:native(`add(8, 4)`, \[8, 4\]))

### md:eval(md:native(`add(8, 4)`, \[8, 4\]), ?E16)

- md:eval(md:native(`add(8, 4)`, \[8, 4\]), 12)

### md:all\_native(\[8, 4\])

Yes.

### md:is(?K15, md:native(`add(7, 4)`, \[7, 4\]))

- md:is(11, md:native(`add(7, 4)`, \[7, 4\]))

### md:eval(md:native(`add(7, 4)`, \[7, 4\]), ?F16)

- md:eval(md:native(`add(7, 4)`, \[7, 4\]), 11)

### md:all\_native(\[7, 4\])

Yes.

### md:is(?K15, md:native(`add(10, 4)`, \[10, 4\]))

- md:is(14, md:native(`add(10, 4)`, \[10, 4\]))

### md:eval(md:native(`add(10, 4)`, \[10, 4\]), ?G16)

- md:eval(md:native(`add(10, 4)`, \[10, 4\]), 14)

### md:all\_native(\[10, 4\])

Yes.

### md:is(?K15, md:native(`add(10, 3)`, \[10, 3\]))

- md:is(13, md:native(`add(10, 3)`, \[10, 3\]))

### md:eval(md:native(`add(10, 3)`, \[10, 3\]), ?H16)

- md:eval(md:native(`add(10, 3)`, \[10, 3\]), 13)

### md:all\_native(\[10, 3\])

Yes.

### md:is(?K15, md:native(`add(10, 2)`, \[10, 2\]))

- md:is(12, md:native(`add(10, 2)`, \[10, 2\]))

### md:eval(md:native(`add(10, 2)`, \[10, 2\]), ?I16)

- md:eval(md:native(`add(10, 2)`, \[10, 2\]), 12)

### md:all\_native(\[10, 2\])

Yes.

### md:is(?K15, md:native(`add(9, 3)`, \[9, 3\]))

- md:is(12, md:native(`add(9, 3)`, \[9, 3\]))

### md:eval(md:native(`add(9, 3)`, \[9, 3\]), ?J16)

- md:eval(md:native(`add(9, 3)`, \[9, 3\]), 12)

### md:all\_native(\[9, 3\])

Yes.

### md:is(?K15, md:native(`add(9, 2)`, \[9, 2\]))

- md:is(11, md:native(`add(9, 2)`, \[9, 2\]))

### md:eval(md:native(`add(9, 2)`, \[9, 2\]), ?K16)

- md:eval(md:native(`add(9, 2)`, \[9, 2\]), 11)

### md:all\_native(\[9, 2\])

Yes.

### md:is(?K15, md:native(`add(7, 3)`, \[7, 3\]))

- md:is(10, md:native(`add(7, 3)`, \[7, 3\]))

### md:eval(md:native(`add(7, 3)`, \[7, 3\]), ?L16)

- md:eval(md:native(`add(7, 3)`, \[7, 3\]), 10)

### md:all\_native(\[7, 3\])

Yes.

### md:is(?K15, md:native(`add(7, 2)`, \[7, 2\]))

- md:is(9, md:native(`add(7, 2)`, \[7, 2\]))

### md:eval(md:native(`add(7, 2)`, \[7, 2\]), ?M16)

- md:eval(md:native(`add(7, 2)`, \[7, 2\]), 9)

### md:all\_native(\[7, 2\])

Yes.

### md:is(?G15, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?N16)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 11)

Yes.

### md:order(4, 11, ?O16)

- md:order(4, 11, "\<")

### md:srl\_compare(4, 11, ?P16)

- md:srl\_compare(4, 11, "\<")

### md:is(?K15, md:native(`add(9, 4)`, \[9, 4\]))

- md:is(13, md:native(`add(9, 4)`, \[9, 4\]))

### md:eval(md:native(`add(9, 4)`, \[9, 4\]), ?Q16)

- md:eval(md:native(`add(9, 4)`, \[9, 4\]), 13)

### md:all\_native(\[9, 4\])

Yes.

### md:is(?K15, md:native(`add(13, 4)`, \[13, 4\]))

- md:is(17, md:native(`add(13, 4)`, \[13, 4\]))

### md:eval(md:native(`add(13, 4)`, \[13, 4\]), ?R16)

- md:eval(md:native(`add(13, 4)`, \[13, 4\]), 17)

### md:all\_native(\[13, 4\])

Yes.

### md:is(?K15, md:native(`add(12, 3)`, \[12, 3\]))

- md:is(15, md:native(`add(12, 3)`, \[12, 3\]))

### md:eval(md:native(`add(12, 3)`, \[12, 3\]), ?S16)

- md:eval(md:native(`add(12, 3)`, \[12, 3\]), 15)

### md:all\_native(\[12, 3\])

Yes.

### md:is(?K15, md:native(`add(12, 2)`, \[12, 2\]))

- md:is(14, md:native(`add(12, 2)`, \[12, 2\]))

### md:eval(md:native(`add(12, 2)`, \[12, 2\]), ?T16)

- md:eval(md:native(`add(12, 2)`, \[12, 2\]), 14)

### md:all\_native(\[12, 2\])

Yes.

### md:is(?K15, md:native(`add(11, 3)`, \[11, 3\]))

- md:is(14, md:native(`add(11, 3)`, \[11, 3\]))

### md:eval(md:native(`add(11, 3)`, \[11, 3\]), ?U16)

- md:eval(md:native(`add(11, 3)`, \[11, 3\]), 14)

### md:all\_native(\[11, 3\])

Yes.

### md:is(?K15, md:native(`add(11, 2)`, \[11, 2\]))

- md:is(13, md:native(`add(11, 2)`, \[11, 2\]))

### md:eval(md:native(`add(11, 2)`, \[11, 2\]), ?V16)

- md:eval(md:native(`add(11, 2)`, \[11, 2\]), 13)

### md:all\_native(\[11, 2\])

Yes.

### md:is(?K15, md:native(`add(14, 3)`, \[14, 3\]))

- md:is(17, md:native(`add(14, 3)`, \[14, 3\]))

### md:eval(md:native(`add(14, 3)`, \[14, 3\]), ?W16)

- md:eval(md:native(`add(14, 3)`, \[14, 3\]), 17)

### md:all\_native(\[14, 3\])

Yes.

### md:is(?K15, md:native(`add(14, 2)`, \[14, 2\]))

- md:is(16, md:native(`add(14, 2)`, \[14, 2\]))

### md:eval(md:native(`add(14, 2)`, \[14, 2\]), ?X16)

- md:eval(md:native(`add(14, 2)`, \[14, 2\]), 16)

### md:all\_native(\[14, 2\])

Yes.

### md:is(?G15, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?Y16)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 11)

Yes.

### md:order(5, 11, ?Z16)

- md:order(5, 11, "\<")

### md:srl\_compare(5, 11, ?A17)

- md:srl\_compare(5, 11, "\<")

### md:is(?K15, md:native(`add(13, 3)`, \[13, 3\]))

- md:is(16, md:native(`add(13, 3)`, \[13, 3\]))

### md:eval(md:native(`add(13, 3)`, \[13, 3\]), ?B17)

- md:eval(md:native(`add(13, 3)`, \[13, 3\]), 16)

### md:all\_native(\[13, 3\])

Yes.

### md:is(?K15, md:native(`add(13, 2)`, \[13, 2\]))

- md:is(15, md:native(`add(13, 2)`, \[13, 2\]))

### md:eval(md:native(`add(13, 2)`, \[13, 2\]), ?C17)

- md:eval(md:native(`add(13, 2)`, \[13, 2\]), 15)

### md:all\_native(\[13, 2\])

Yes.

### md:is(?K15, md:native(`add(17, 3)`, \[17, 3\]))

- md:is(20, md:native(`add(17, 3)`, \[17, 3\]))

### md:eval(md:native(`add(17, 3)`, \[17, 3\]), ?D17)

- md:eval(md:native(`add(17, 3)`, \[17, 3\]), 20)

### md:all\_native(\[17, 3\])

Yes.

### md:is(?K15, md:native(`add(17, 2)`, \[17, 2\]))

- md:is(19, md:native(`add(17, 2)`, \[17, 2\]))

### md:eval(md:native(`add(17, 2)`, \[17, 2\]), ?E17)

- md:eval(md:native(`add(17, 2)`, \[17, 2\]), 19)

### md:all\_native(\[17, 2\])

Yes.

### md:is(?G15, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?F17)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:all\_native(\[5\])

Yes.

### md:compare(le, 6, 11)

Yes.

### md:order(6, 11, ?G17)

- md:order(6, 11, "\<")

### md:srl\_compare(6, 11, ?H17)

- md:srl\_compare(6, 11, "\<")

### question 2(?I17)

- question 2(23)

### release(?J17)

- release(23)

### md:ordered(23)

Yes.

### md:number(23)

Yes.

### md:max(\[2, 4, 5, 8, 9, 9, 15, 19, 21, 22, 23\], ?K17)

- md:max(\[2, 4, 5, 8, 9, 9, 15, 19, 21, 22, 23\], 23)

### md:furthest(max, \[4, 5, 8, 9, 9, 15, 19, 21, 22, 23\], 2, ?L17)

- md:furthest(max, \[4, 5, 8, 9, 9, 15, 19, 21, 22, 23\], 2, 23)

### md:run(max, \[4, 5, 8, 9, 9, 15, 19, 21, 22, 23\], ?M17, ?N17)

No answers.

### md:furthest(max, \[5, 8, 9, 9, 15, 19, 21, 22, 23\], 4, ?O17)

- md:furthest(max, \[5, 8, 9, 9, 15, 19, 21, 22, 23\], 4, 23)

### md:run(max, \[5, 8, 9, 9, 15, 19, 21, 22, 23\], ?P17, ?Q17)

No answers.

### md:further(max, 5, 4, ?R17)

- md:further(max, 5, 4, 5)

### md:apply(max, \[5, 4\], ?S17)

- md:apply(max, \[5, 4\], 5)

### md:calculate(max, \[5, 4\], ?T17)

- md:calculate(max, \[5, 4\], 5)

### md:order(5, 4, ?U17)

- md:order(5, 4, "\>")

### md:srl\_compare(5, 4, ?V17)

- md:srl\_compare(5, 4, "\>")

### md:furthest(max, \[8, 9, 9, 15, 19, 21, 22, 23\], 5, ?W17)

- md:furthest(max, \[8, 9, 9, 15, 19, 21, 22, 23\], 5, 23)

### md:run(max, \[8, 9, 9, 15, 19, 21, 22, 23\], ?X17, ?Y17)

No answers.

### md:further(max, 8, 5, ?Z17)

- md:further(max, 8, 5, 8)

### md:apply(max, \[8, 5\], ?A18)

- md:apply(max, \[8, 5\], 8)

### md:calculate(max, \[8, 5\], ?B18)

- md:calculate(max, \[8, 5\], 8)

### md:order(8, 5, ?C18)

- md:order(8, 5, "\>")

### md:srl\_compare(8, 5, ?D18)

- md:srl\_compare(8, 5, "\>")

### md:furthest(max, \[9, 9, 15, 19, 21, 22, 23\], 8, ?E18)

- md:furthest(max, \[9, 9, 15, 19, 21, 22, 23\], 8, 23)

### md:run(max, \[9, 9, 15, 19, 21, 22, 23\], ?F18, ?G18)

No answers.

### md:furthest(max, \[9, 15, 19, 21, 22, 23\], 9, ?H18)

- md:furthest(max, \[9, 15, 19, 21, 22, 23\], 9, 23)

### md:run(max, \[9, 15, 19, 21, 22, 23\], ?I18, ?J18)

No answers.

### md:further(max, 9, 9, ?K18)

- md:further(max, 9, 9, 9)

### md:apply(max, \[9, 9\], ?L18)

- md:apply(max, \[9, 9\], 9)

### md:calculate(max, \[9, 9\], ?M18)

- md:calculate(max, \[9, 9\], 9)

### md:order(9, 9, ?N18)

- md:order(9, 9, "=")

### md:srl\_compare(9, 9, ?O18)

- md:srl\_compare(9, 9, "=")

### md:furthest(max, \[15, 19, 21, 22, 23\], 9, ?P18)

- md:furthest(max, \[15, 19, 21, 22, 23\], 9, 23)

### md:run(max, \[15, 19, 21, 22, 23\], ?Q18, ?R18)

No answers.

### md:further(max, 15, 9, ?S18)

- md:further(max, 15, 9, 15)

### md:apply(max, \[15, 9\], ?T18)

- md:apply(max, \[15, 9\], 15)

### md:calculate(max, \[15, 9\], ?U18)

- md:calculate(max, \[15, 9\], 15)

### md:order(15, 9, ?V18)

- md:order(15, 9, "\>")

### md:srl\_compare(15, 9, ?W18)

- md:srl\_compare(15, 9, "\>")

### md:furthest(max, \[19, 21, 22, 23\], 15, ?X18)

- md:furthest(max, \[19, 21, 22, 23\], 15, 23)

### md:run(max, \[19, 21, 22, 23\], ?Y18, ?Z18)

No answers.

### md:further(max, 19, 15, ?A19)

- md:further(max, 19, 15, 19)

### md:apply(max, \[19, 15\], ?B19)

- md:apply(max, \[19, 15\], 19)

### md:calculate(max, \[19, 15\], ?C19)

- md:calculate(max, \[19, 15\], 19)

### md:order(19, 15, ?D19)

- md:order(19, 15, "\>")

### md:srl\_compare(19, 15, ?E19)

- md:srl\_compare(19, 15, "\>")

### md:furthest(max, \[21, 22, 23\], 19, ?F19)

- md:furthest(max, \[21, 22, 23\], 19, 23)

### md:run(max, \[21, 22, 23\], ?G19, ?H19)

No answers.

### md:further(max, 21, 19, ?I19)

- md:further(max, 21, 19, 21)

### md:apply(max, \[21, 19\], ?J19)

- md:apply(max, \[21, 19\], 21)

### md:calculate(max, \[21, 19\], ?K19)

- md:calculate(max, \[21, 19\], 21)

### md:order(21, 19, ?L19)

- md:order(21, 19, "\>")

### md:srl\_compare(21, 19, ?M19)

- md:srl\_compare(21, 19, "\>")

### md:furthest(max, \[22, 23\], 21, ?N19)

- md:furthest(max, \[22, 23\], 21, 23)

### md:run(max, \[22, 23\], ?O19, ?P19)

No answers.

### md:furthest(max, \[23\], 22, ?Q19)

- md:furthest(max, \[23\], 22, 23)

### md:run(max, \[23\], ?R19, ?S19)

No answers.

### md:further(max, 23, 22, ?T19)

- md:further(max, 23, 22, 23)

### md:apply(max, \[23, 22\], ?U19)

- md:apply(max, \[23, 22\], 23)

### md:calculate(max, \[23, 22\], ?V19)

- md:calculate(max, \[23, 22\], 23)

### md:order(23, 22, ?W19)

- md:order(23, 22, "\>")

### md:srl\_compare(23, 22, ?X19)

- md:srl\_compare(23, 22, "\>")

### md:furthest(max, "\[\]", 23, ?Y19)

- md:furthest(max, "\[\]", 23, 23)

### question 3(?Z19)

- question 3(requirements)
- question 3(architecture)
- question 3(database)
- question 3(backend)
- question 3(integration)
- question 3(security review)
- question 3(launch)

### critical(?A20)

- critical(requirements)
- critical(architecture)
- critical(database)
- critical(backend)
- critical(integration)
- critical(security review)
- critical(launch)

### slack(?B20, 0)

- slack(requirements, 0)
- slack(architecture, 0)
- slack(database, 0)
- slack(backend, 0)
- slack(integration, 0)
- slack(security review, 0)
- slack(launch, 0)

### onward(?C20, requirements, ?D20)

- onward(0, requirements, 2)
- onward(1, requirements, 5)
- onward(1, requirements, 4)
- onward(2, requirements, 9)
- onward(2, requirements, 10)
- onward(2, requirements, 8)
- onward(3, requirements, 15)
- onward(3, requirements, 14)
- onward(3, requirements, 13)
- onward(3, requirements, 12)
- onward(4, requirements, 19)
- onward(4, requirements, 17)
- onward(4, requirements, 16)
- onward(4, requirements, 15)
- onward(4, requirements, 14)
- onward(5, requirements, 22)
- onward(5, requirements, 21)
- onward(5, requirements, 18)
- onward(5, requirements, 17)
- onward(5, requirements, 16)
- onward(5, requirements, 15)
- onward(6, requirements, 23)
- onward(6, requirements, 22)

### md:ordered(18)

Yes.

### md:number(18)

Yes.

### md:max(\[2, 4, 5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?E20)

- md:max(\[2, 4, 5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 23)

### md:is(?F20, md:native(`sub(sub(23, 0), 23)`, \[23, 0, 23\]))

- md:is(0, md:native(`sub(sub(23, 0), 23)`, \[23, 0, 23\]))

### md:eval(md:native(`sub(sub(23, 0), 23)`, \[23, 0, 23\]), ?G20)

- md:eval(md:native(`sub(sub(23, 0), 23)`, \[23, 0, 23\]), 0)

### md:all\_native(\[23, 0, 23\])

Yes.

### md:all\_native(\[23\])

Yes.

### onward(?C20, architecture, ?D20)

- onward(0, architecture, 3)
- onward(1, architecture, 7)
- onward(1, architecture, 6)
- onward(2, architecture, 13)
- onward(2, architecture, 10)
- onward(3, architecture, 17)
- onward(3, architecture, 13)
- onward(3, architecture, 12)
- onward(4, architecture, 20)
- onward(4, architecture, 19)
- onward(4, architecture, 14)
- onward(4, architecture, 13)
- onward(5, architecture, 21)
- onward(5, architecture, 20)

### md:max(\[3, 6, 7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], ?E20)

- md:max(\[3, 6, 7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 21)

### md:is(?F20, md:native(`sub(sub(23, 2), 21)`, \[23, 2, 21\]))

- md:is(0, md:native(`sub(sub(23, 2), 21)`, \[23, 2, 21\]))

### md:eval(md:native(`sub(sub(23, 2), 21)`, \[23, 2, 21\]), ?H20)

- md:eval(md:native(`sub(sub(23, 2), 21)`, \[23, 2, 21\]), 0)

### md:all\_native(\[23, 2, 21\])

Yes.

### md:all\_native(\[21\])

Yes.

### onward(?C20, api, ?D20)

- onward(0, api, 2)
- onward(1, api, 8)
- onward(1, api, 7)
- onward(2, api, 12)
- onward(2, api, 11)
- onward(3, api, 15)
- onward(3, api, 14)
- onward(3, api, 13)
- onward(4, api, 16)
- onward(4, api, 15)
- onward(4, api, 14)

### md:max(\[2, 7, 8, 11, 12, 13, 14, 14, 15, 15, 16\], ?E20)

- md:max(\[2, 7, 8, 11, 12, 13, 14, 14, 15, 15, 16\], 16)

### md:is(?F20, md:native(`sub(sub(23, 2), 16)`, \[23, 2, 16\]))

- md:is(5, md:native(`sub(sub(23, 2), 16)`, \[23, 2, 16\]))

### md:eval(md:native(`sub(sub(23, 2), 16)`, \[23, 2, 16\]), ?I20)

- md:eval(md:native(`sub(sub(23, 2), 16)`, \[23, 2, 16\]), 5)

### md:all\_native(\[23, 2, 16\])

Yes.

### md:all\_native(\[16\])

Yes.

### onward(?C20, database, ?D20)

- onward(0, database, 4)
- onward(1, database, 10)
- onward(2, database, 14)
- onward(3, database, 17)
- onward(3, database, 16)
- onward(4, database, 18)
- onward(4, database, 17)

### md:max(\[4, 10, 14, 16, 17, 17, 18\], ?E20)

- md:max(\[4, 10, 14, 16, 17, 17, 18\], 18)

### md:is(?F20, md:native(`sub(sub(23, 5), 18)`, \[23, 5, 18\]))

- md:is(0, md:native(`sub(sub(23, 5), 18)`, \[23, 5, 18\]))

### md:eval(md:native(`sub(sub(23, 5), 18)`, \[23, 5, 18\]), ?J20)

- md:eval(md:native(`sub(sub(23, 5), 18)`, \[23, 5, 18\]), 0)

### md:all\_native(\[23, 5, 18\])

Yes.

### md:all\_native(\[18\])

Yes.

### onward(?C20, backend, ?D20)

- onward(0, backend, 6)
- onward(1, backend, 10)
- onward(2, backend, 13)
- onward(2, backend, 12)
- onward(3, backend, 14)
- onward(3, backend, 13)

### md:max(\[6, 10, 12, 13, 13, 14\], ?E20)

- md:max(\[6, 10, 12, 13, 13, 14\], 14)

### md:is(?F20, md:native(`sub(sub(23, 9), 14)`, \[23, 9, 14\]))

- md:is(0, md:native(`sub(sub(23, 9), 14)`, \[23, 9, 14\]))

### md:eval(md:native(`sub(sub(23, 9), 14)`, \[23, 9, 14\]), ?K20)

- md:eval(md:native(`sub(sub(23, 9), 14)`, \[23, 9, 14\]), 0)

### md:all\_native(\[23, 9, 14\])

Yes.

### md:all\_native(\[14\])

Yes.

### onward(?C20, frontend, ?D20)

- onward(0, frontend, 5)
- onward(1, frontend, 9)
- onward(2, frontend, 12)
- onward(2, frontend, 11)
- onward(3, frontend, 13)
- onward(3, frontend, 12)

### md:max(\[5, 9, 11, 12, 12, 13\], ?E20)

- md:max(\[5, 9, 11, 12, 12, 13\], 13)

### md:is(?F20, md:native(`sub(sub(23, 4), 13)`, \[23, 4, 13\]))

- md:is(6, md:native(`sub(sub(23, 4), 13)`, \[23, 4, 13\]))

### md:eval(md:native(`sub(sub(23, 4), 13)`, \[23, 4, 13\]), ?L20)

- md:eval(md:native(`sub(sub(23, 4), 13)`, \[23, 4, 13\]), 6)

### md:all\_native(\[23, 4, 13\])

Yes.

### md:all\_native(\[13\])

Yes.

### onward(?C20, authentication, ?D20)

- onward(0, authentication, 3)
- onward(1, authentication, 7)
- onward(2, authentication, 10)
- onward(2, authentication, 9)
- onward(3, authentication, 11)
- onward(3, authentication, 10)

### md:max(\[3, 7, 9, 10, 10, 11\], ?E20)

- md:max(\[3, 7, 9, 10, 10, 11\], 11)

### md:is(?F20, md:native(`sub(sub(23, 5), 11)`, \[23, 5, 11\]))

- md:is(7, md:native(`sub(sub(23, 5), 11)`, \[23, 5, 11\]))

### md:eval(md:native(`sub(sub(23, 5), 11)`, \[23, 5, 11\]), ?M20)

- md:eval(md:native(`sub(sub(23, 5), 11)`, \[23, 5, 11\]), 7)

### md:all\_native(\[23, 5, 11\])

Yes.

### md:all\_native(\[11\])

Yes.

### onward(?C20, integration, ?D20)

- onward(0, integration, 4)
- onward(1, integration, 7)
- onward(1, integration, 6)
- onward(2, integration, 8)
- onward(2, integration, 7)

### md:max(\[4, 6, 7, 7, 8\], ?E20)

- md:max(\[4, 6, 7, 7, 8\], 8)

### md:is(?F20, md:native(`sub(sub(23, 15), 8)`, \[23, 15, 8\]))

- md:is(0, md:native(`sub(sub(23, 15), 8)`, \[23, 15, 8\]))

### md:eval(md:native(`sub(sub(23, 15), 8)`, \[23, 15, 8\]), ?N20)

- md:eval(md:native(`sub(sub(23, 15), 8)`, \[23, 15, 8\]), 0)

### md:all\_native(\[23, 15, 8\])

Yes.

### md:all\_native(\[8\])

Yes.

### onward(?C20, security review, ?D20)

- onward(0, security review, 3)
- onward(1, security review, 4)

### md:max(\[3, 4\], ?E20)

- md:max(\[3, 4\], 4)

### md:is(?F20, md:native(`sub(sub(23, 19), 4)`, \[23, 19, 4\]))

- md:is(0, md:native(`sub(sub(23, 19), 4)`, \[23, 19, 4\]))

### md:eval(md:native(`sub(sub(23, 19), 4)`, \[23, 19, 4\]), ?O20)

- md:eval(md:native(`sub(sub(23, 19), 4)`, \[23, 19, 4\]), 0)

### md:all\_native(\[23, 19, 4\])

Yes.

### onward(?C20, load test, ?D20)

- onward(0, load test, 2)
- onward(1, load test, 3)

### md:max(\[2, 3\], ?E20)

- md:max(\[2, 3\], 3)

### md:is(?F20, md:native(`sub(sub(23, 19), 3)`, \[23, 19, 3\]))

- md:is(1, md:native(`sub(sub(23, 19), 3)`, \[23, 19, 3\]))

### md:eval(md:native(`sub(sub(23, 19), 3)`, \[23, 19, 3\]), ?P20)

- md:eval(md:native(`sub(sub(23, 19), 3)`, \[23, 19, 3\]), 1)

### md:all\_native(\[23, 19, 3\])

Yes.

### onward(?C20, launch, ?D20)

- onward(0, launch, 1)

### md:ordered(1)

Yes.

### md:max(\[1\], ?E20)

- md:max(\[1\], 1)

### md:is(?F20, md:native(`sub(sub(23, 22), 1)`, \[23, 22, 1\]))

- md:is(0, md:native(`sub(sub(23, 22), 1)`, \[23, 22, 1\]))

### md:eval(md:native(`sub(sub(23, 22), 1)`, \[23, 22, 1\]), ?Q20)

- md:eval(md:native(`sub(sub(23, 22), 1)`, \[23, 22, 1\]), 0)

### md:all\_native(\[23, 22, 1\])

Yes.

### md:furthest(max, "\[\]", 1, ?R20)

- md:furthest(max, "\[\]", 1, 1)

### md:furthest(max, \[3\], 2, ?S20)

- md:furthest(max, \[3\], 2, 3)

### md:run(max, \[3\], ?T20, ?U20)

No answers.

### md:furthest(max, "\[\]", 3, ?V20)

- md:furthest(max, "\[\]", 3, 3)

### md:furthest(max, \[4\], 3, ?W20)

- md:furthest(max, \[4\], 3, 4)

### md:further(max, 4, 3, ?X20)

- md:further(max, 4, 3, 4)

### md:apply(max, \[4, 3\], ?Y20)

- md:apply(max, \[4, 3\], 4)

### md:calculate(max, \[4, 3\], ?Z20)

- md:calculate(max, \[4, 3\], 4)

### md:order(4, 3, ?A21)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?B21)

- md:srl\_compare(4, 3, "\>")

### md:furthest(max, \[6, 7, 7, 8\], 4, ?C21)

- md:furthest(max, \[6, 7, 7, 8\], 4, 8)

### md:run(max, \[6, 7, 7, 8\], ?D21, ?E21)

No answers.

### md:further(max, 6, 4, ?F21)

- md:further(max, 6, 4, 6)

### md:apply(max, \[6, 4\], ?G21)

- md:apply(max, \[6, 4\], 6)

### md:calculate(max, \[6, 4\], ?H21)

- md:calculate(max, \[6, 4\], 6)

### md:order(6, 4, ?I21)

- md:order(6, 4, "\>")

### md:srl\_compare(6, 4, ?J21)

- md:srl\_compare(6, 4, "\>")

### md:furthest(max, \[7, 7, 8\], 6, ?K21)

- md:furthest(max, \[7, 7, 8\], 6, 8)

### md:run(max, \[7, 7, 8\], ?L21, ?M21)

No answers.

### md:furthest(max, \[7, 8\], 7, ?N21)

- md:furthest(max, \[7, 8\], 7, 8)

### md:run(max, \[7, 8\], ?O21, ?P21)

No answers.

### md:further(max, 7, 7, ?Q21)

- md:further(max, 7, 7, 7)

### md:apply(max, \[7, 7\], ?R21)

- md:apply(max, \[7, 7\], 7)

### md:calculate(max, \[7, 7\], ?S21)

- md:calculate(max, \[7, 7\], 7)

### md:order(7, 7, ?T21)

- md:order(7, 7, "=")

### md:srl\_compare(7, 7, ?U21)

- md:srl\_compare(7, 7, "=")

### md:furthest(max, \[8\], 7, ?V21)

- md:furthest(max, \[8\], 7, 8)

### md:run(max, \[8\], ?W21, ?X21)

No answers.

### md:furthest(max, "\[\]", 8, ?Y21)

- md:furthest(max, "\[\]", 8, 8)

### md:furthest(max, \[7, 9, 10, 10, 11\], 3, ?Z21)

- md:furthest(max, \[7, 9, 10, 10, 11\], 3, 11)

### md:run(max, \[7, 9, 10, 10, 11\], ?A22, ?B22)

No answers.

### md:further(max, 7, 3, ?C22)

- md:further(max, 7, 3, 7)

### md:apply(max, \[7, 3\], ?D22)

- md:apply(max, \[7, 3\], 7)

### md:calculate(max, \[7, 3\], ?E22)

- md:calculate(max, \[7, 3\], 7)

### md:order(7, 3, ?F22)

- md:order(7, 3, "\>")

### md:srl\_compare(7, 3, ?G22)

- md:srl\_compare(7, 3, "\>")

### md:furthest(max, \[9, 10, 10, 11\], 7, ?H22)

- md:furthest(max, \[9, 10, 10, 11\], 7, 11)

### md:run(max, \[9, 10, 10, 11\], ?I22, ?J22)

No answers.

### md:furthest(max, \[10, 10, 11\], 9, ?K22)

- md:furthest(max, \[10, 10, 11\], 9, 11)

### md:run(max, \[10, 10, 11\], ?L22, ?M22)

No answers.

### md:furthest(max, \[10, 11\], 10, ?N22)

- md:furthest(max, \[10, 11\], 10, 11)

### md:run(max, \[10, 11\], ?O22, ?P22)

No answers.

### md:furthest(max, \[11\], 10, ?Q22)

- md:furthest(max, \[11\], 10, 11)

### md:run(max, \[11\], ?R22, ?S22)

No answers.

### md:furthest(max, "\[\]", 11, ?T22)

- md:furthest(max, "\[\]", 11, 11)

### md:furthest(max, \[9, 11, 12, 12, 13\], 5, ?U22)

- md:furthest(max, \[9, 11, 12, 12, 13\], 5, 13)

### md:run(max, \[9, 11, 12, 12, 13\], ?V22, ?W22)

No answers.

### md:further(max, 9, 5, ?X22)

- md:further(max, 9, 5, 9)

### md:apply(max, \[9, 5\], ?Y22)

- md:apply(max, \[9, 5\], 9)

### md:calculate(max, \[9, 5\], ?Z22)

- md:calculate(max, \[9, 5\], 9)

### md:order(9, 5, ?A23)

- md:order(9, 5, "\>")

### md:srl\_compare(9, 5, ?B23)

- md:srl\_compare(9, 5, "\>")

### md:furthest(max, \[11, 12, 12, 13\], 9, ?C23)

- md:furthest(max, \[11, 12, 12, 13\], 9, 13)

### md:run(max, \[11, 12, 12, 13\], ?D23, ?E23)

No answers.

### md:further(max, 11, 9, ?F23)

- md:further(max, 11, 9, 11)

### md:apply(max, \[11, 9\], ?G23)

- md:apply(max, \[11, 9\], 11)

### md:calculate(max, \[11, 9\], ?H23)

- md:calculate(max, \[11, 9\], 11)

### md:order(11, 9, ?I23)

- md:order(11, 9, "\>")

### md:srl\_compare(11, 9, ?J23)

- md:srl\_compare(11, 9, "\>")

### md:furthest(max, \[12, 12, 13\], 11, ?K23)

- md:furthest(max, \[12, 12, 13\], 11, 13)

### md:run(max, \[12, 12, 13\], ?L23, ?M23)

No answers.

### md:furthest(max, \[12, 13\], 12, ?N23)

- md:furthest(max, \[12, 13\], 12, 13)

### md:run(max, \[12, 13\], ?O23, ?P23)

No answers.

### md:furthest(max, \[13\], 12, ?Q23)

- md:furthest(max, \[13\], 12, 13)

### md:run(max, \[13\], ?R23, ?S23)

No answers.

### md:furthest(max, "\[\]", 13, ?T23)

- md:furthest(max, "\[\]", 13, 13)

### md:furthest(max, \[10, 12, 13, 13, 14\], 6, ?U23)

- md:furthest(max, \[10, 12, 13, 13, 14\], 6, 14)

### md:run(max, \[10, 12, 13, 13, 14\], ?V23, ?W23)

No answers.

### md:further(max, 10, 6, ?X23)

- md:further(max, 10, 6, 10)

### md:apply(max, \[10, 6\], ?Y23)

- md:apply(max, \[10, 6\], 10)

### md:calculate(max, \[10, 6\], ?Z23)

- md:calculate(max, \[10, 6\], 10)

### md:order(10, 6, ?A24)

- md:order(10, 6, "\>")

### md:srl\_compare(10, 6, ?B24)

- md:srl\_compare(10, 6, "\>")

### md:furthest(max, \[12, 13, 13, 14\], 10, ?C24)

- md:furthest(max, \[12, 13, 13, 14\], 10, 14)

### md:run(max, \[12, 13, 13, 14\], ?D24, ?E24)

No answers.

### md:further(max, 12, 10, ?F24)

- md:further(max, 12, 10, 12)

### md:apply(max, \[12, 10\], ?G24)

- md:apply(max, \[12, 10\], 12)

### md:calculate(max, \[12, 10\], ?H24)

- md:calculate(max, \[12, 10\], 12)

### md:order(12, 10, ?I24)

- md:order(12, 10, "\>")

### md:srl\_compare(12, 10, ?J24)

- md:srl\_compare(12, 10, "\>")

### md:furthest(max, \[13, 13, 14\], 12, ?K24)

- md:furthest(max, \[13, 13, 14\], 12, 14)

### md:run(max, \[13, 13, 14\], ?L24, ?M24)

No answers.

### md:furthest(max, \[13, 14\], 13, ?N24)

- md:furthest(max, \[13, 14\], 13, 14)

### md:run(max, \[13, 14\], ?O24, ?P24)

No answers.

### md:furthest(max, \[14\], 13, ?Q24)

- md:furthest(max, \[14\], 13, 14)

### md:run(max, \[14\], ?R24, ?S24)

No answers.

### md:furthest(max, "\[\]", 14, ?T24)

- md:furthest(max, "\[\]", 14, 14)

### md:furthest(max, \[10, 14, 16, 17, 17, 18\], 4, ?U24)

- md:furthest(max, \[10, 14, 16, 17, 17, 18\], 4, 18)

### md:run(max, \[10, 14, 16, 17, 17, 18\], ?V24, ?W24)

No answers.

### md:further(max, 10, 4, ?X24)

- md:further(max, 10, 4, 10)

### md:apply(max, \[10, 4\], ?Y24)

- md:apply(max, \[10, 4\], 10)

### md:calculate(max, \[10, 4\], ?Z24)

- md:calculate(max, \[10, 4\], 10)

### md:order(10, 4, ?A25)

- md:order(10, 4, "\>")

### md:srl\_compare(10, 4, ?B25)

- md:srl\_compare(10, 4, "\>")

### md:furthest(max, \[14, 16, 17, 17, 18\], 10, ?C25)

- md:furthest(max, \[14, 16, 17, 17, 18\], 10, 18)

### md:run(max, \[14, 16, 17, 17, 18\], ?D25, ?E25)

No answers.

### md:further(max, 14, 10, ?F25)

- md:further(max, 14, 10, 14)

### md:apply(max, \[14, 10\], ?G25)

- md:apply(max, \[14, 10\], 14)

### md:calculate(max, \[14, 10\], ?H25)

- md:calculate(max, \[14, 10\], 14)

### md:order(14, 10, ?I25)

- md:order(14, 10, "\>")

### md:srl\_compare(14, 10, ?J25)

- md:srl\_compare(14, 10, "\>")

### md:furthest(max, \[16, 17, 17, 18\], 14, ?K25)

- md:furthest(max, \[16, 17, 17, 18\], 14, 18)

### md:run(max, \[16, 17, 17, 18\], ?L25, ?M25)

No answers.

### md:further(max, 16, 14, ?N25)

- md:further(max, 16, 14, 16)

### md:apply(max, \[16, 14\], ?O25)

- md:apply(max, \[16, 14\], 16)

### md:calculate(max, \[16, 14\], ?P25)

- md:calculate(max, \[16, 14\], 16)

### md:order(16, 14, ?Q25)

- md:order(16, 14, "\>")

### md:srl\_compare(16, 14, ?R25)

- md:srl\_compare(16, 14, "\>")

### md:furthest(max, \[17, 17, 18\], 16, ?S25)

- md:furthest(max, \[17, 17, 18\], 16, 18)

### md:run(max, \[17, 17, 18\], ?T25, ?U25)

No answers.

### md:furthest(max, \[17, 18\], 17, ?V25)

- md:furthest(max, \[17, 18\], 17, 18)

### md:run(max, \[17, 18\], ?W25, ?X25)

No answers.

### md:furthest(max, \[18\], 17, ?Y25)

- md:furthest(max, \[18\], 17, 18)

### md:run(max, \[18\], ?Z25, ?A26)

No answers.

### md:further(max, 18, 17, ?B26)

- md:further(max, 18, 17, 18)

### md:apply(max, \[18, 17\], ?C26)

- md:apply(max, \[18, 17\], 18)

### md:calculate(max, \[18, 17\], ?D26)

- md:calculate(max, \[18, 17\], 18)

### md:order(18, 17, ?E26)

- md:order(18, 17, "\>")

### md:srl\_compare(18, 17, ?F26)

- md:srl\_compare(18, 17, "\>")

### md:furthest(max, "\[\]", 18, ?G26)

- md:furthest(max, "\[\]", 18, 18)

### md:furthest(max, \[7, 8, 11, 12, 13, 14, 14, 15, 15, 16\], 2, ?H26)

- md:furthest(max, \[7, 8, 11, 12, 13, 14, 14, 15, 15, 16\], 2, 16)

### md:run(max, \[7, 8, 11, 12, 13, 14, 14, 15, 15, 16\], ?I26, ?J26)

No answers.

### md:further(max, 7, 2, ?K26)

- md:further(max, 7, 2, 7)

### md:apply(max, \[7, 2\], ?L26)

- md:apply(max, \[7, 2\], 7)

### md:calculate(max, \[7, 2\], ?M26)

- md:calculate(max, \[7, 2\], 7)

### md:order(7, 2, ?N26)

- md:order(7, 2, "\>")

### md:srl\_compare(7, 2, ?O26)

- md:srl\_compare(7, 2, "\>")

### md:furthest(max, \[8, 11, 12, 13, 14, 14, 15, 15, 16\], 7, ?P26)

- md:furthest(max, \[8, 11, 12, 13, 14, 14, 15, 15, 16\], 7, 16)

### md:run(max, \[8, 11, 12, 13, 14, 14, 15, 15, 16\], ?Q26, ?R26)

No answers.

### md:furthest(max, \[11, 12, 13, 14, 14, 15, 15, 16\], 8, ?S26)

- md:furthest(max, \[11, 12, 13, 14, 14, 15, 15, 16\], 8, 16)

### md:run(max, \[11, 12, 13, 14, 14, 15, 15, 16\], ?T26, ?U26)

No answers.

### md:further(max, 11, 8, ?V26)

- md:further(max, 11, 8, 11)

### md:apply(max, \[11, 8\], ?W26)

- md:apply(max, \[11, 8\], 11)

### md:calculate(max, \[11, 8\], ?X26)

- md:calculate(max, \[11, 8\], 11)

### md:order(11, 8, ?Y26)

- md:order(11, 8, "\>")

### md:srl\_compare(11, 8, ?Z26)

- md:srl\_compare(11, 8, "\>")

### md:furthest(max, \[12, 13, 14, 14, 15, 15, 16\], 11, ?A27)

- md:furthest(max, \[12, 13, 14, 14, 15, 15, 16\], 11, 16)

### md:run(max, \[12, 13, 14, 14, 15, 15, 16\], ?B27, ?C27)

No answers.

### md:furthest(max, \[13, 14, 14, 15, 15, 16\], 12, ?D27)

- md:furthest(max, \[13, 14, 14, 15, 15, 16\], 12, 16)

### md:run(max, \[13, 14, 14, 15, 15, 16\], ?E27, ?F27)

No answers.

### md:furthest(max, \[14, 14, 15, 15, 16\], 13, ?G27)

- md:furthest(max, \[14, 14, 15, 15, 16\], 13, 16)

### md:run(max, \[14, 14, 15, 15, 16\], ?H27, ?I27)

No answers.

### md:furthest(max, \[14, 15, 15, 16\], 14, ?J27)

- md:furthest(max, \[14, 15, 15, 16\], 14, 16)

### md:run(max, \[14, 15, 15, 16\], ?K27, ?L27)

No answers.

### md:furthest(max, \[15, 15, 16\], 14, ?M27)

- md:furthest(max, \[15, 15, 16\], 14, 16)

### md:run(max, \[15, 15, 16\], ?N27, ?O27)

No answers.

### md:furthest(max, \[15, 16\], 15, ?P27)

- md:furthest(max, \[15, 16\], 15, 16)

### md:run(max, \[15, 16\], ?Q27, ?R27)

No answers.

### md:furthest(max, \[16\], 15, ?S27)

- md:furthest(max, \[16\], 15, 16)

### md:run(max, \[16\], ?T27, ?U27)

No answers.

### md:furthest(max, "\[\]", 16, ?V27)

- md:furthest(max, "\[\]", 16, 16)

### md:furthest(max, \[6, 7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 3, ?W27)

- md:furthest(max, \[6, 7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 3, 21)

### md:run(max, \[6, 7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], ?X27, ?Y27)

No answers.

### md:furthest(max, \[7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 6, ?Z27)

- md:furthest(max, \[7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 6, 21)

### md:run(max, \[7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], ?A28, ?B28)

No answers.

### md:furthest(max, \[10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 7, ?C28)

- md:furthest(max, \[10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 7, 21)

### md:run(max, \[10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], ?D28, ?E28)

No answers.

### md:further(max, 10, 7, ?F28)

- md:further(max, 10, 7, 10)

### md:apply(max, \[10, 7\], ?G28)

- md:apply(max, \[10, 7\], 10)

### md:calculate(max, \[10, 7\], ?H28)

- md:calculate(max, \[10, 7\], 10)

### md:order(10, 7, ?I28)

- md:order(10, 7, "\>")

### md:srl\_compare(10, 7, ?J28)

- md:srl\_compare(10, 7, "\>")

### md:furthest(max, \[12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 10, ?K28)

- md:furthest(max, \[12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 10, 21)

### md:run(max, \[12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], ?L28, ?M28)

No answers.

### md:furthest(max, \[13, 13, 13, 14, 17, 19, 20, 20, 21\], 12, ?N28)

- md:furthest(max, \[13, 13, 13, 14, 17, 19, 20, 20, 21\], 12, 21)

### md:run(max, \[13, 13, 13, 14, 17, 19, 20, 20, 21\], ?O28, ?P28)

No answers.

### md:furthest(max, \[13, 13, 14, 17, 19, 20, 20, 21\], 13, ?Q28)

- md:furthest(max, \[13, 13, 14, 17, 19, 20, 20, 21\], 13, 21)

### md:run(max, \[13, 13, 14, 17, 19, 20, 20, 21\], ?R28, ?S28)

No answers.

### md:furthest(max, \[13, 14, 17, 19, 20, 20, 21\], 13, ?T28)

- md:furthest(max, \[13, 14, 17, 19, 20, 20, 21\], 13, 21)

### md:run(max, \[13, 14, 17, 19, 20, 20, 21\], ?U28, ?V28)

No answers.

### md:furthest(max, \[14, 17, 19, 20, 20, 21\], 13, ?W28)

- md:furthest(max, \[14, 17, 19, 20, 20, 21\], 13, 21)

### md:run(max, \[14, 17, 19, 20, 20, 21\], ?X28, ?Y28)

No answers.

### md:furthest(max, \[17, 19, 20, 20, 21\], 14, ?Z28)

- md:furthest(max, \[17, 19, 20, 20, 21\], 14, 21)

### md:run(max, \[17, 19, 20, 20, 21\], ?A29, ?B29)

No answers.

### md:furthest(max, \[19, 20, 20, 21\], 17, ?C29)

- md:furthest(max, \[19, 20, 20, 21\], 17, 21)

### md:run(max, \[19, 20, 20, 21\], ?D29, ?E29)

No answers.

### md:furthest(max, \[20, 20, 21\], 19, ?F29)

- md:furthest(max, \[20, 20, 21\], 19, 21)

### md:run(max, \[20, 20, 21\], ?G29, ?H29)

No answers.

### md:furthest(max, \[20, 21\], 20, ?I29)

- md:furthest(max, \[20, 21\], 20, 21)

### md:run(max, \[20, 21\], ?J29, ?K29)

No answers.

### md:further(max, 20, 20, ?L29)

- md:further(max, 20, 20, 20)

### md:apply(max, \[20, 20\], ?M29)

- md:apply(max, \[20, 20\], 20)

### md:calculate(max, \[20, 20\], ?N29)

- md:calculate(max, \[20, 20\], 20)

### md:order(20, 20, ?O29)

- md:order(20, 20, "=")

### md:srl\_compare(20, 20, ?P29)

- md:srl\_compare(20, 20, "=")

### md:furthest(max, \[21\], 20, ?Q29)

- md:furthest(max, \[21\], 20, 21)

### md:run(max, \[21\], ?R29, ?S29)

No answers.

### md:furthest(max, "\[\]", 21, ?T29)

- md:furthest(max, "\[\]", 21, 21)

### md:furthest(max, \[4, 5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 2, ?U29)

- md:furthest(max, \[4, 5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 2, 23)

### md:run(max, \[4, 5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?V29, ?W29)

No answers.

### md:furthest(max, \[5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 4, ?X29)

- md:furthest(max, \[5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 4, 23)

### md:run(max, \[5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?Y29, ?Z29)

No answers.

### md:furthest(max, \[8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 5, ?A30)

- md:furthest(max, \[8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 5, 23)

### md:run(max, \[8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?B30, ?C30)

No answers.

### md:furthest(max, \[9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 8, ?D30)

- md:furthest(max, \[9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 8, 23)

### md:run(max, \[9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?E30, ?F30)

No answers.

### md:furthest(max, \[10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 9, ?G30)

- md:furthest(max, \[10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 9, 23)

### md:run(max, \[10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?H30, ?I30)

No answers.

### md:furthest(max, \[12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 10, ?J30)

- md:furthest(max, \[12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 10, 23)

### md:run(max, \[12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?K30, ?L30)

No answers.

### md:furthest(max, \[13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 12, ?M30)

- md:furthest(max, \[13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 12, 23)

### md:run(max, \[13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?N30, ?O30)

No answers.

### md:furthest(max, \[14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 13, ?P30)

- md:furthest(max, \[14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 13, 23)

### md:run(max, \[14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?Q30, ?R30)

No answers.

### md:furthest(max, \[14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 14, ?S30)

- md:furthest(max, \[14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 14, 23)

### md:run(max, \[14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?T30, ?U30)

No answers.

### md:furthest(max, \[15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 14, ?V30)

- md:furthest(max, \[15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 14, 23)

### md:run(max, \[15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?W30, ?X30)

No answers.

### md:furthest(max, \[15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 15, ?Y30)

- md:furthest(max, \[15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 15, 23)

### md:run(max, \[15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?Z30, ?A31)

No answers.

### md:furthest(max, \[15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 15, ?B31)

- md:furthest(max, \[15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 15, 23)

### md:run(max, \[15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?C31, ?D31)

No answers.

### md:furthest(max, \[16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 15, ?E31)

- md:furthest(max, \[16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 15, 23)

### md:run(max, \[16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], ?F31, ?G31)

No answers.

### md:furthest(max, \[16, 17, 17, 18, 19, 21, 22, 22, 23\], 16, ?H31)

- md:furthest(max, \[16, 17, 17, 18, 19, 21, 22, 22, 23\], 16, 23)

### md:run(max, \[16, 17, 17, 18, 19, 21, 22, 22, 23\], ?I31, ?J31)

No answers.

### md:furthest(max, \[17, 17, 18, 19, 21, 22, 22, 23\], 16, ?K31)

- md:furthest(max, \[17, 17, 18, 19, 21, 22, 22, 23\], 16, 23)

### md:run(max, \[17, 17, 18, 19, 21, 22, 22, 23\], ?L31, ?M31)

No answers.

### md:furthest(max, \[17, 18, 19, 21, 22, 22, 23\], 17, ?N31)

- md:furthest(max, \[17, 18, 19, 21, 22, 22, 23\], 17, 23)

### md:run(max, \[17, 18, 19, 21, 22, 22, 23\], ?O31, ?P31)

No answers.

### md:furthest(max, \[18, 19, 21, 22, 22, 23\], 17, ?Q31)

- md:furthest(max, \[18, 19, 21, 22, 22, 23\], 17, 23)

### md:run(max, \[18, 19, 21, 22, 22, 23\], ?R31, ?S31)

No answers.

### md:furthest(max, \[19, 21, 22, 22, 23\], 18, ?T31)

- md:furthest(max, \[19, 21, 22, 22, 23\], 18, 23)

### md:run(max, \[19, 21, 22, 22, 23\], ?U31, ?V31)

No answers.

### md:further(max, 19, 18, ?W31)

- md:further(max, 19, 18, 19)

### md:apply(max, \[19, 18\], ?X31)

- md:apply(max, \[19, 18\], 19)

### md:calculate(max, \[19, 18\], ?Y31)

- md:calculate(max, \[19, 18\], 19)

### md:order(19, 18, ?Z31)

- md:order(19, 18, "\>")

### md:srl\_compare(19, 18, ?A32)

- md:srl\_compare(19, 18, "\>")

### md:furthest(max, \[21, 22, 22, 23\], 19, ?B32)

- md:furthest(max, \[21, 22, 22, 23\], 19, 23)

### md:run(max, \[21, 22, 22, 23\], ?C32, ?D32)

No answers.

### md:furthest(max, \[22, 22, 23\], 21, ?E32)

- md:furthest(max, \[22, 22, 23\], 21, 23)

### md:run(max, \[22, 22, 23\], ?F32, ?G32)

No answers.

### md:furthest(max, \[22, 23\], 22, ?H32)

- md:furthest(max, \[22, 23\], 22, 23)

### md:further(max, 22, 22, ?I32)

- md:further(max, 22, 22, 22)

### md:apply(max, \[22, 22\], ?J32)

- md:apply(max, \[22, 22\], 22)

### md:calculate(max, \[22, 22\], ?K32)

- md:calculate(max, \[22, 22\], 22)

### md:order(22, 22, ?L32)

- md:order(22, 22, "=")

### md:srl\_compare(22, 22, ?M32)

- md:srl\_compare(22, 22, "=")

### onward(?N32, ?O32, ?P32)

- onward(0, requirements, 2)
- onward(0, architecture, 3)
- onward(0, api, 2)
- onward(0, database, 4)
- onward(0, backend, 6)
- onward(0, frontend, 5)
- onward(0, authentication, 3)
- onward(0, integration, 4)
- onward(0, security review, 3)
- onward(0, load test, 2)
- onward(0, launch, 1)
- onward(1, requirements, 5)
- onward(1, requirements, 4)
- onward(1, architecture, 7)
- onward(1, api, 8)
- onward(1, database, 10)
- onward(1, api, 7)
- onward(1, architecture, 6)
- onward(1, backend, 10)
- onward(1, frontend, 9)
- onward(1, authentication, 7)
- onward(1, integration, 7)
- onward(1, integration, 6)
- onward(1, security review, 4)
- onward(1, load test, 3)
- onward(2, requirements, 9)
- onward(2, requirements, 10)
- onward(2, architecture, 13)
- onward(2, requirements, 8)
- onward(2, api, 12)
- onward(2, database, 14)
- onward(2, api, 11)
- onward(2, architecture, 10)
- onward(2, backend, 13)
- onward(2, frontend, 12)
- onward(2, authentication, 10)
- onward(2, backend, 12)
- onward(2, frontend, 11)
- onward(2, authentication, 9)
- onward(2, integration, 8)
- onward(2, integration, 7)
- onward(3, requirements, 15)
- onward(3, requirements, 14)
- onward(3, architecture, 17)
- onward(3, requirements, 13)
- onward(3, requirements, 12)
- onward(3, api, 15)
- onward(3, database, 17)
- onward(3, api, 14)
- onward(3, architecture, 13)
- onward(3, database, 16)
- onward(3, api, 13)
- onward(3, architecture, 12)
- onward(3, backend, 14)
- onward(3, frontend, 13)
- onward(3, authentication, 11)
- onward(3, backend, 13)
- onward(3, frontend, 12)
- onward(3, authentication, 10)
- onward(4, requirements, 19)
- onward(4, requirements, 17)
- onward(4, architecture, 20)
- onward(4, requirements, 16)
- onward(4, requirements, 15)
- onward(4, architecture, 19)
- onward(4, requirements, 14)
- onward(4, api, 16)
- onward(4, database, 18)
- onward(4, api, 15)
- onward(4, architecture, 14)
- onward(4, database, 17)
- onward(4, api, 14)
- onward(4, architecture, 13)
- onward(5, requirements, 22)
- onward(5, requirements, 21)
- onward(5, requirements, 18)
- onward(5, architecture, 21)
- onward(5, requirements, 17)
- onward(5, requirements, 16)
- onward(5, architecture, 20)
- onward(5, requirements, 15)
- onward(6, requirements, 23)
- onward(6, requirements, 22)

### md:is(?Q32, md:native(`add(3, 2)`, \[3, 2\]))

- md:is(5, md:native(`add(3, 2)`, \[3, 2\]))

### md:eval(md:native(`add(3, 2)`, \[3, 2\]), ?R32)

- md:eval(md:native(`add(3, 2)`, \[3, 2\]), 5)

### md:all\_native(\[3, 2\])

Yes.

### md:is(?Q32, md:native(`add(6, 2)`, \[6, 2\]))

- md:is(8, md:native(`add(6, 2)`, \[6, 2\]))

### md:eval(md:native(`add(6, 2)`, \[6, 2\]), ?S32)

- md:eval(md:native(`add(6, 2)`, \[6, 2\]), 8)

### md:all\_native(\[6, 2\])

Yes.

### md:is(?Q32, md:native(`add(5, 2)`, \[5, 2\]))

- md:is(7, md:native(`add(5, 2)`, \[5, 2\]))

### md:eval(md:native(`add(5, 2)`, \[5, 2\]), ?T32)

- md:eval(md:native(`add(5, 2)`, \[5, 2\]), 7)

### md:all\_native(\[5, 2\])

Yes.

### md:is(?Q32, md:native(`add(2, 4)`, \[2, 4\]))

- md:is(6, md:native(`add(2, 4)`, \[2, 4\]))

### md:eval(md:native(`add(2, 4)`, \[2, 4\]), ?U32)

- md:eval(md:native(`add(2, 4)`, \[2, 4\]), 6)

### md:all\_native(\[2, 4\])

Yes.

### md:is(?Q32, md:native(`add(1, 3)`, \[1, 3\]))

- md:is(4, md:native(`add(1, 3)`, \[1, 3\]))

### md:eval(md:native(`add(1, 3)`, \[1, 3\]), ?V32)

- md:eval(md:native(`add(1, 3)`, \[1, 3\]), 4)

### md:all\_native(\[1, 3\])

Yes.

### md:is(?Q32, md:native(`add(1, 2)`, \[1, 2\]))

- md:is(3, md:native(`add(1, 2)`, \[1, 2\]))

### md:eval(md:native(`add(1, 2)`, \[1, 2\]), ?W32)

- md:eval(md:native(`add(1, 2)`, \[1, 2\]), 3)

### md:all\_native(\[1, 2\])

Yes.

### md:is(?Q32, md:native(`add(8, 2)`, \[8, 2\]))

- md:is(10, md:native(`add(8, 2)`, \[8, 2\]))

### md:eval(md:native(`add(8, 2)`, \[8, 2\]), ?X32)

- md:eval(md:native(`add(8, 2)`, \[8, 2\]), 10)

### md:all\_native(\[8, 2\])

Yes.

### md:is(?Q32, md:native(`add(7, 5)`, \[7, 5\]))

- md:is(12, md:native(`add(7, 5)`, \[7, 5\]))

### md:eval(md:native(`add(7, 5)`, \[7, 5\]), ?Y32)

- md:eval(md:native(`add(7, 5)`, \[7, 5\]), 12)

### md:all\_native(\[7, 5\])

Yes.

### md:is(?Q32, md:native(`add(6, 6)`, \[6, 6\]))

- md:is(12, md:native(`add(6, 6)`, \[6, 6\]))

### md:eval(md:native(`add(6, 6)`, \[6, 6\]), ?Z32)

- md:eval(md:native(`add(6, 6)`, \[6, 6\]), 12)

### md:all\_native(\[6, 6\])

Yes.

### md:is(?Q32, md:native(`add(6, 5)`, \[6, 5\]))

- md:is(11, md:native(`add(6, 5)`, \[6, 5\]))

### md:eval(md:native(`add(6, 5)`, \[6, 5\]), ?A33)

- md:eval(md:native(`add(6, 5)`, \[6, 5\]), 11)

### md:all\_native(\[6, 5\])

Yes.

### md:is(?Q32, md:native(`add(6, 3)`, \[6, 3\]))

- md:is(9, md:native(`add(6, 3)`, \[6, 3\]))

### md:eval(md:native(`add(6, 3)`, \[6, 3\]), ?B33)

- md:eval(md:native(`add(6, 3)`, \[6, 3\]), 9)

### md:all\_native(\[6, 3\])

Yes.

### md:is(?Q32, md:native(`add(4, 4)`, \[4, 4\]))

- md:is(8, md:native(`add(4, 4)`, \[4, 4\]))

### md:eval(md:native(`add(4, 4)`, \[4, 4\]), ?C33)

- md:eval(md:native(`add(4, 4)`, \[4, 4\]), 8)

### md:all\_native(\[4, 4\])

Yes.

### md:is(?Q32, md:native(`add(12, 4)`, \[12, 4\]))

- md:is(16, md:native(`add(12, 4)`, \[12, 4\]))

### md:eval(md:native(`add(12, 4)`, \[12, 4\]), ?D33)

- md:eval(md:native(`add(12, 4)`, \[12, 4\]), 16)

### md:all\_native(\[12, 4\])

Yes.

### md:is(?Q32, md:native(`add(8, 6)`, \[8, 6\]))

- md:is(14, md:native(`add(8, 6)`, \[8, 6\]))

### md:eval(md:native(`add(8, 6)`, \[8, 6\]), ?E33)

- md:eval(md:native(`add(8, 6)`, \[8, 6\]), 14)

### md:all\_native(\[8, 6\])

Yes.

### md:is(?Q32, md:native(`add(8, 5)`, \[8, 5\]))

- md:is(13, md:native(`add(8, 5)`, \[8, 5\]))

### md:eval(md:native(`add(8, 5)`, \[8, 5\]), ?F33)

- md:eval(md:native(`add(8, 5)`, \[8, 5\]), 13)

### md:all\_native(\[8, 5\])

Yes.

### md:is(?Q32, md:native(`add(8, 3)`, \[8, 3\]))

- md:is(11, md:native(`add(8, 3)`, \[8, 3\]))

### md:eval(md:native(`add(8, 3)`, \[8, 3\]), ?G33)

- md:eval(md:native(`add(8, 3)`, \[8, 3\]), 11)

### md:all\_native(\[8, 3\])

Yes.

### md:is(?Q32, md:native(`add(15, 2)`, \[15, 2\]))

- md:is(17, md:native(`add(15, 2)`, \[15, 2\]))

### md:eval(md:native(`add(15, 2)`, \[15, 2\]), ?H33)

- md:eval(md:native(`add(15, 2)`, \[15, 2\]), 17)

### md:all\_native(\[15, 2\])

Yes.

### md:is(?Q32, md:native(`add(16, 3)`, \[16, 3\]))

- md:is(19, md:native(`add(16, 3)`, \[16, 3\]))

### md:eval(md:native(`add(16, 3)`, \[16, 3\]), ?I33)

- md:eval(md:native(`add(16, 3)`, \[16, 3\]), 19)

### md:all\_native(\[16, 3\])

Yes.

### md:is(?Q32, md:native(`add(14, 4)`, \[14, 4\]))

- md:is(18, md:native(`add(14, 4)`, \[14, 4\]))

### md:eval(md:native(`add(14, 4)`, \[14, 4\]), ?J33)

- md:eval(md:native(`add(14, 4)`, \[14, 4\]), 18)

### md:all\_native(\[14, 4\])

Yes.

### md:is(?Q32, md:native(`add(20, 2)`, \[20, 2\]))

- md:is(22, md:native(`add(20, 2)`, \[20, 2\]))

### md:eval(md:native(`add(20, 2)`, \[20, 2\]), ?K33)

- md:eval(md:native(`add(20, 2)`, \[20, 2\]), 22)

### md:all\_native(\[20, 2\])

Yes.

### md:is(?Q32, md:native(`add(16, 2)`, \[16, 2\]))

- md:is(18, md:native(`add(16, 2)`, \[16, 2\]))

### md:eval(md:native(`add(16, 2)`, \[16, 2\]), ?L33)

- md:eval(md:native(`add(16, 2)`, \[16, 2\]), 18)

### md:all\_native(\[16, 2\])

Yes.

### md:is(?Q32, md:native(`add(18, 3)`, \[18, 3\]))

- md:is(21, md:native(`add(18, 3)`, \[18, 3\]))

### md:eval(md:native(`add(18, 3)`, \[18, 3\]), ?M33)

- md:eval(md:native(`add(18, 3)`, \[18, 3\]), 21)

### md:all\_native(\[18, 3\])

Yes.

### md:is(?Q32, md:native(`add(21, 2)`, \[21, 2\]))

- md:is(23, md:native(`add(21, 2)`, \[21, 2\]))

### md:eval(md:native(`add(21, 2)`, \[21, 2\]), ?N33)

- md:eval(md:native(`add(21, 2)`, \[21, 2\]), 23)

### md:all\_native(\[21, 2\])

Yes.

### question 4(?O33, ?P33)

- question 4(requirements, 0)
- question 4(architecture, 0)
- question 4(api, 5)
- question 4(database, 0)
- question 4(backend, 0)
- question 4(frontend, 6)
- question 4(authentication, 7)
- question 4(integration, 0)
- question 4(security review, 0)
- question 4(load test, 1)
- question 4(launch, 0)

### slack(?Q33, ?R33)

- slack(requirements, 0)
- slack(architecture, 0)
- slack(api, 5)
- slack(database, 0)
- slack(backend, 0)
- slack(frontend, 6)
- slack(authentication, 7)
- slack(integration, 0)
- slack(security review, 0)
- slack(load test, 1)
- slack(launch, 0)

### check 1 holds(?S33, ?T33, ?U33)

- check 1 holds(requirements, 0, 2)
- check 1 holds(architecture, 2, 5)
- check 1 holds(api, 2, 4)
- check 1 holds(database, 5, 9)
- check 1 holds(backend, 9, 15)
- check 1 holds(frontend, 4, 9)
- check 1 holds(authentication, 5, 8)
- check 1 holds(integration, 15, 19)
- check 1 holds(security review, 19, 22)
- check 1 holds(load test, 19, 21)
- check 1 holds(launch, 22, 23)

### overlap(requirements, ?V33)

No answers.

### md:count("\[\]", ?W33)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?X33)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?Y33)

- md:srl\_compare(0, 0, "=")

### md:compare(ge, 0, 0)

Yes.

### overlap(architecture, ?V33)

No answers.

### md:compare(ge, 2, 0)

Yes.

### overlap(api, ?V33)

No answers.

### overlap(database, ?V33)

No answers.

### md:compare(ge, 5, 0)

Yes.

### md:order(5, 0, ?Z33)

- md:order(5, 0, "\>")

### md:srl\_compare(5, 0, ?A34)

- md:srl\_compare(5, 0, "\>")

### overlap(backend, ?V33)

No answers.

### md:compare(ge, 9, 0)

Yes.

### md:order(9, 0, ?B34)

- md:order(9, 0, "\>")

### md:srl\_compare(9, 0, ?C34)

- md:srl\_compare(9, 0, "\>")

### overlap(frontend, ?V33)

No answers.

### md:compare(ge, 4, 0)

Yes.

### overlap(authentication, ?V33)

No answers.

### overlap(integration, ?V33)

No answers.

### md:compare(ge, 15, 0)

Yes.

### md:order(15, 0, ?D34)

- md:order(15, 0, "\>")

### md:srl\_compare(15, 0, ?E34)

- md:srl\_compare(15, 0, "\>")

### overlap(security review, ?V33)

No answers.

### md:compare(ge, 19, 0)

Yes.

### md:order(19, 0, ?F34)

- md:order(19, 0, "\>")

### md:srl\_compare(19, 0, ?G34)

- md:srl\_compare(19, 0, "\>")

### overlap(load test, ?V33)

No answers.

### overlap(launch, ?V33)

No answers.

### md:compare(ge, 22, 0)

Yes.

### md:order(22, 0, ?H34)

- md:order(22, 0, "\>")

### md:srl\_compare(22, 0, ?I34)

- md:srl\_compare(22, 0, "\>")

### plan(architecture, ?J34, ?K34)

- plan(architecture, 2, 5)

### plan(requirements, ?L34, ?M34)

- plan(requirements, 0, 2)

### md:compare(lt, 2, 2)

No.

### md:order(2, 2, ?N34)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?O34)

- md:srl\_compare(2, 2, "=")

### plan(api, ?J34, ?K34)

- plan(api, 2, 4)

### plan(database, ?J34, ?K34)

- plan(database, 5, 9)

### md:compare(lt, 5, 5)

No.

### md:order(5, 5, ?P34)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?Q34)

- md:srl\_compare(5, 5, "=")

### plan(backend, ?J34, ?K34)

- plan(backend, 9, 15)

### md:compare(lt, 9, 4)

No.

### md:order(9, 4, ?R34)

- md:order(9, 4, "\>")

### md:srl\_compare(9, 4, ?S34)

- md:srl\_compare(9, 4, "\>")

### md:compare(lt, 9, 9)

No.

### plan(frontend, ?J34, ?K34)

- plan(frontend, 4, 9)

### md:compare(lt, 4, 4)

No.

### plan(authentication, ?J34, ?K34)

- plan(authentication, 5, 8)

### plan(integration, ?J34, ?K34)

- plan(integration, 15, 19)

### md:compare(lt, 15, 15)

No.

### md:compare(lt, 15, 9)

No.

### md:compare(lt, 15, 8)

No.

### md:order(15, 8, ?T34)

- md:order(15, 8, "\>")

### md:srl\_compare(15, 8, ?U34)

- md:srl\_compare(15, 8, "\>")

### plan(security review, ?J34, ?K34)

- plan(security review, 19, 22)

### md:compare(lt, 19, 19)

No.

### md:order(19, 19, ?V34)

- md:order(19, 19, "=")

### md:srl\_compare(19, 19, ?W34)

- md:srl\_compare(19, 19, "=")

### plan(load test, ?J34, ?K34)

- plan(load test, 19, 21)

### plan(launch, ?J34, ?K34)

- plan(launch, 22, 23)

### md:compare(lt, 22, 22)

No.

### md:compare(lt, 22, 21)

No.

### check 1 fails(?X34, ?Y34, ?Z34)

No answers.

### check 1 holds(requirements, 0, 2)

Yes.

### check 1 holds(architecture, 2, 5)

Yes.

### check 1 holds(api, 2, 4)

Yes.

### check 1 holds(database, 5, 9)

Yes.

### check 1 holds(backend, 9, 15)

Yes.

### check 1 holds(frontend, 4, 9)

Yes.

### check 1 holds(authentication, 5, 8)

Yes.

### check 1 holds(integration, 15, 19)

Yes.

### check 1 holds(security review, 19, 22)

Yes.

### check 1 holds(load test, 19, 21)

Yes.

### check 1 holds(launch, 22, 23)

Yes.

### check 2 holds(?A35)

- check 2 holds(23)

### md:sum(\[1, 2, 3, 3, 4, 4, 6\], ?B35)

- md:sum(\[1, 2, 3, 3, 4, 4, 6\], 23)

### md:compare(eq, 23, 23)

Yes.

### md:order(23, 23, ?C35)

- md:order(23, 23, "=")

### md:srl\_compare(23, 23, ?D35)

- md:srl\_compare(23, 23, "=")

### md:added(\[1, 2, 3, 3, 4, 4, 6\], 0, none, ?E35)

- md:added(\[1, 2, 3, 3, 4, 4, 6\], 0, none, 23)

### md:run(sum, \[1, 2, 3, 3, 4, 4, 6\], ?F35, ?G35)

No answers.

### md:exactly(0, 1, ?H35)

- md:exactly(0, 1, 1)

### md:added(\[2, 3, 3, 4, 4, 6\], 1, none, ?I35)

- md:added(\[2, 3, 3, 4, 4, 6\], 1, none, 23)

### md:run(sum, \[2, 3, 3, 4, 4, 6\], ?J35, ?K35)

No answers.

### md:exactly(1, 2, ?L35)

- md:exactly(1, 2, 3)

### md:added(\[3, 3, 4, 4, 6\], 3, none, ?M35)

- md:added(\[3, 3, 4, 4, 6\], 3, none, 23)

### md:run(sum, \[3, 3, 4, 4, 6\], ?N35, ?O35)

No answers.

### md:exactly(3, 3, ?P35)

- md:exactly(3, 3, 6)

### md:added(\[3, 4, 4, 6\], 6, none, ?Q35)

- md:added(\[3, 4, 4, 6\], 6, none, 23)

### md:run(sum, \[3, 4, 4, 6\], ?R35, ?S35)

No answers.

### md:exactly(6, 3, ?T35)

- md:exactly(6, 3, 9)

### md:added(\[4, 4, 6\], 9, none, ?U35)

- md:added(\[4, 4, 6\], 9, none, 23)

### md:run(sum, \[4, 4, 6\], ?V35, ?W35)

No answers.

### md:exactly(9, 4, ?X35)

- md:exactly(9, 4, 13)

### md:added(\[4, 6\], 13, none, ?Y35)

- md:added(\[4, 6\], 13, none, 23)

### md:run(sum, \[4, 6\], ?Z35, ?A36)

No answers.

### md:exactly(13, 4, ?B36)

- md:exactly(13, 4, 17)

### md:added(\[6\], 17, none, ?C36)

- md:added(\[6\], 17, none, 23)

### md:run(sum, \[6\], ?D36, ?E36)

No answers.

### md:exactly(17, 6, ?F36)

- md:exactly(17, 6, 23)

### md:added("\[\]", 23, none, ?G36)

- md:added("\[\]", 23, none, 23)

### check 2 fails(?H36)

No answers.

### check 2 holds(23)

Yes.

### release(23)

Yes.

### critical(backend)

Yes.

### slack(frontend, 6)

Yes.

### slack(load test, 1)

Yes.

### critical(frontend)

No.

### md:furthest(max, \[2, 3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 0, 22)

Yes.

### md:furthest(max, \[3, 6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 2, 22)

Yes.

### md:furthest(max, \[6, 7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 3, 22)

Yes.

### md:furthest(max, \[7, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 6, 22)

Yes.

### md:furthest(max, \[9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 7, 22)

Yes.

### md:furthest(max, \[10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 9, 22)

Yes.

### md:furthest(max, \[11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 10, 22)

Yes.

### md:furthest(max, \[12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 11, 22)

Yes.

### md:furthest(max, \[12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 12, 22)

Yes.

### md:furthest(max, \[13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 12, 22)

Yes.

### md:furthest(max, \[13, 14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 13, 22)

Yes.

### md:furthest(max, \[14, 14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 13, 22)

Yes.

### md:furthest(max, \[14, 15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 14, 22)

Yes.

### md:furthest(max, \[15, 15, 16, 16, 17, 17, 19, 20, 21, 22\], 14, 22)

Yes.

### md:furthest(max, \[15, 16, 16, 17, 17, 19, 20, 21, 22\], 15, 22)

Yes.

### md:furthest(max, \[16, 16, 17, 17, 19, 20, 21, 22\], 15, 22)

Yes.

### md:furthest(max, \[16, 17, 17, 19, 20, 21, 22\], 16, 22)

Yes.

### md:furthest(max, \[17, 17, 19, 20, 21, 22\], 16, 22)

Yes.

### md:furthest(max, \[17, 19, 20, 21, 22\], 17, 22)

Yes.

### md:furthest(max, \[19, 20, 21, 22\], 17, 22)

Yes.

### md:furthest(max, \[20, 21, 22\], 19, 22)

Yes.

### md:furthest(max, \[21, 22\], 20, 22)

Yes.

### md:furthest(max, \[22\], 21, 22)

Yes.

### md:furthest(max, "\[\]", 22, 22)

Yes.

### md:furthest(max, \[4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 0, 19)

Yes.

### md:furthest(max, \[7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 4, 19)

Yes.

### md:furthest(max, \[9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 7, 19)

Yes.

### md:furthest(max, \[10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 9, 19)

Yes.

### md:furthest(max, \[10, 11, 12, 12, 13, 14, 14, 17, 19\], 10, 19)

Yes.

### md:furthest(max, \[11, 12, 12, 13, 14, 14, 17, 19\], 10, 19)

Yes.

### md:furthest(max, \[12, 12, 13, 14, 14, 17, 19\], 11, 19)

Yes.

### md:furthest(max, \[12, 13, 14, 14, 17, 19\], 12, 19)

Yes.

### md:furthest(max, \[13, 14, 14, 17, 19\], 12, 19)

Yes.

### md:furthest(max, \[14, 14, 17, 19\], 13, 19)

Yes.

### md:furthest(max, \[14, 17, 19\], 14, 19)

Yes.

### md:furthest(max, \[17, 19\], 14, 19)

Yes.

### md:furthest(max, \[19\], 17, 19)

Yes.

### md:furthest(max, "\[\]", 19, 19)

Yes.

### md:furthest(max, \[3, 5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], 0, 15)

Yes.

### md:furthest(max, \[5, 6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], 3, 15)

Yes.

### md:furthest(max, \[6, 6, 7, 8, 8, 9, 10, 10, 13, 15\], 5, 15)

Yes.

### md:furthest(max, \[6, 7, 8, 8, 9, 10, 10, 13, 15\], 6, 15)

Yes.

### md:furthest(max, \[7, 8, 8, 9, 10, 10, 13, 15\], 6, 15)

Yes.

### md:furthest(max, \[8, 8, 9, 10, 10, 13, 15\], 7, 15)

Yes.

### md:furthest(max, \[8, 9, 10, 10, 13, 15\], 8, 15)

Yes.

### md:furthest(max, \[9, 10, 10, 13, 15\], 8, 15)

Yes.

### md:furthest(max, \[10, 10, 13, 15\], 9, 15)

Yes.

### md:furthest(max, \[10, 13, 15\], 10, 15)

Yes.

### md:furthest(max, \[13, 15\], 10, 15)

Yes.

### md:furthest(max, \[15\], 13, 15)

Yes.

### md:furthest(max, "\[\]", 15, 15)

Yes.

### md:furthest(max, \[2, 4\], 0, 4)

Yes.

### md:furthest(max, \[4\], 2, 4)

Yes.

### md:furthest(max, "\[\]", 4, 4)

Yes.

### md:furthest(max, \[2, 4, 4, 7, 9\], 0, 9)

Yes.

### md:furthest(max, \[4, 4, 7, 9\], 2, 9)

Yes.

### md:furthest(max, \[4, 7, 9\], 4, 9)

Yes.

### md:furthest(max, \[7, 9\], 4, 9)

Yes.

### md:furthest(max, \[9\], 7, 9)

Yes.

### md:furthest(max, "\[\]", 9, 9)

Yes.

### md:furthest(max, \[3, 5\], 0, 5)

Yes.

### md:furthest(max, \[5\], 3, 5)

Yes.

### md:furthest(max, "\[\]", 5, 5)

Yes.

### md:furthest(max, \[2\], 0, 2)

Yes.

### md:furthest(max, "\[\]", 2, 2)

Yes.

### md:furthest(max, "\[\]", 0, 0)

Yes.

### md:furthest(max, \[4, 5, 8, 9, 9, 15, 19, 21, 22, 23\], 2, 23)

Yes.

### md:furthest(max, \[5, 8, 9, 9, 15, 19, 21, 22, 23\], 4, 23)

Yes.

### md:furthest(max, \[8, 9, 9, 15, 19, 21, 22, 23\], 5, 23)

Yes.

### md:furthest(max, \[9, 9, 15, 19, 21, 22, 23\], 8, 23)

Yes.

### md:furthest(max, \[9, 15, 19, 21, 22, 23\], 9, 23)

Yes.

### md:furthest(max, \[15, 19, 21, 22, 23\], 9, 23)

Yes.

### md:furthest(max, \[19, 21, 22, 23\], 15, 23)

Yes.

### md:furthest(max, \[21, 22, 23\], 19, 23)

Yes.

### md:furthest(max, \[22, 23\], 21, 23)

Yes.

### md:furthest(max, \[23\], 22, 23)

Yes.

### md:furthest(max, "\[\]", 23, 23)

Yes.

### md:furthest(max, "\[\]", 1, 1)

Yes.

### md:furthest(max, \[3\], 2, 3)

Yes.

### md:furthest(max, "\[\]", 3, 3)

Yes.

### md:furthest(max, \[4\], 3, 4)

Yes.

### md:furthest(max, \[6, 7, 7, 8\], 4, 8)

Yes.

### md:furthest(max, \[7, 7, 8\], 6, 8)

Yes.

### md:furthest(max, \[7, 8\], 7, 8)

Yes.

### md:furthest(max, \[8\], 7, 8)

Yes.

### md:furthest(max, "\[\]", 8, 8)

Yes.

### md:furthest(max, \[7, 9, 10, 10, 11\], 3, 11)

Yes.

### md:furthest(max, \[9, 10, 10, 11\], 7, 11)

Yes.

### md:furthest(max, \[10, 10, 11\], 9, 11)

Yes.

### md:furthest(max, \[10, 11\], 10, 11)

Yes.

### md:furthest(max, \[11\], 10, 11)

Yes.

### md:furthest(max, "\[\]", 11, 11)

Yes.

### md:furthest(max, \[9, 11, 12, 12, 13\], 5, 13)

Yes.

### md:furthest(max, \[11, 12, 12, 13\], 9, 13)

Yes.

### md:furthest(max, \[12, 12, 13\], 11, 13)

Yes.

### md:furthest(max, \[12, 13\], 12, 13)

Yes.

### md:furthest(max, \[13\], 12, 13)

Yes.

### md:furthest(max, "\[\]", 13, 13)

Yes.

### md:furthest(max, \[10, 12, 13, 13, 14\], 6, 14)

Yes.

### md:furthest(max, \[12, 13, 13, 14\], 10, 14)

Yes.

### md:furthest(max, \[13, 13, 14\], 12, 14)

Yes.

### md:furthest(max, \[13, 14\], 13, 14)

Yes.

### md:furthest(max, \[14\], 13, 14)

Yes.

### md:furthest(max, "\[\]", 14, 14)

Yes.

### md:furthest(max, \[10, 14, 16, 17, 17, 18\], 4, 18)

Yes.

### md:furthest(max, \[14, 16, 17, 17, 18\], 10, 18)

Yes.

### md:furthest(max, \[16, 17, 17, 18\], 14, 18)

Yes.

### md:furthest(max, \[17, 17, 18\], 16, 18)

Yes.

### md:furthest(max, \[17, 18\], 17, 18)

Yes.

### md:furthest(max, \[18\], 17, 18)

Yes.

### md:furthest(max, "\[\]", 18, 18)

Yes.

### md:furthest(max, \[7, 8, 11, 12, 13, 14, 14, 15, 15, 16\], 2, 16)

Yes.

### md:furthest(max, \[8, 11, 12, 13, 14, 14, 15, 15, 16\], 7, 16)

Yes.

### md:furthest(max, \[11, 12, 13, 14, 14, 15, 15, 16\], 8, 16)

Yes.

### md:furthest(max, \[12, 13, 14, 14, 15, 15, 16\], 11, 16)

Yes.

### md:furthest(max, \[13, 14, 14, 15, 15, 16\], 12, 16)

Yes.

### md:furthest(max, \[14, 14, 15, 15, 16\], 13, 16)

Yes.

### md:furthest(max, \[14, 15, 15, 16\], 14, 16)

Yes.

### md:furthest(max, \[15, 15, 16\], 14, 16)

Yes.

### md:furthest(max, \[15, 16\], 15, 16)

Yes.

### md:furthest(max, \[16\], 15, 16)

Yes.

### md:furthest(max, "\[\]", 16, 16)

Yes.

### md:furthest(max, \[6, 7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 3, 21)

Yes.

### md:furthest(max, \[7, 10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 6, 21)

Yes.

### md:furthest(max, \[10, 12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 7, 21)

Yes.

### md:furthest(max, \[12, 13, 13, 13, 14, 17, 19, 20, 20, 21\], 10, 21)

Yes.

### md:furthest(max, \[13, 13, 13, 14, 17, 19, 20, 20, 21\], 12, 21)

Yes.

### md:furthest(max, \[13, 13, 14, 17, 19, 20, 20, 21\], 13, 21)

Yes.

### md:furthest(max, \[13, 14, 17, 19, 20, 20, 21\], 13, 21)

Yes.

### md:furthest(max, \[14, 17, 19, 20, 20, 21\], 13, 21)

Yes.

### md:furthest(max, \[17, 19, 20, 20, 21\], 14, 21)

Yes.

### md:furthest(max, \[19, 20, 20, 21\], 17, 21)

Yes.

### md:furthest(max, \[20, 20, 21\], 19, 21)

Yes.

### md:furthest(max, \[20, 21\], 20, 21)

Yes.

### md:furthest(max, \[21\], 20, 21)

Yes.

### md:furthest(max, "\[\]", 21, 21)

Yes.

### md:furthest(max, \[4, 5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 2, 23)

Yes.

### md:furthest(max, \[5, 8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 4, 23)

Yes.

### md:furthest(max, \[8, 9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 5, 23)

Yes.

### md:furthest(max, \[9, 10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 8, 23)

Yes.

### md:furthest(max, \[10, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 9, 23)

Yes.

### md:furthest(max, \[12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 10, 23)

Yes.

### md:furthest(max, \[13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 12, 23)

Yes.

### md:furthest(max, \[14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 13, 23)

Yes.

### md:furthest(max, \[14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 14, 23)

Yes.

### md:furthest(max, \[15, 15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 14, 23)

Yes.

### md:furthest(max, \[15, 15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 15, 23)

Yes.

### md:furthest(max, \[15, 16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 15, 23)

Yes.

### md:furthest(max, \[16, 16, 17, 17, 18, 19, 21, 22, 22, 23\], 15, 23)

Yes.

### md:furthest(max, \[16, 17, 17, 18, 19, 21, 22, 22, 23\], 16, 23)

Yes.

### md:furthest(max, \[17, 17, 18, 19, 21, 22, 22, 23\], 16, 23)

Yes.

### md:furthest(max, \[17, 18, 19, 21, 22, 22, 23\], 17, 23)

Yes.

### md:furthest(max, \[18, 19, 21, 22, 22, 23\], 17, 23)

Yes.

### md:furthest(max, \[19, 21, 22, 22, 23\], 18, 23)

Yes.

### md:furthest(max, \[21, 22, 22, 23\], 19, 23)

Yes.

### md:furthest(max, \[22, 22, 23\], 21, 23)

Yes.

### md:furthest(max, \[22, 23\], 22, 23)

Yes.

### md:added(\[1, 2, 3, 3, 4, 4, 6\], 0, none, 23)

Yes.

### md:added(\[2, 3, 3, 4, 4, 6\], 1, none, 23)

Yes.

### md:added(\[3, 3, 4, 4, 6\], 3, none, 23)

Yes.

### md:added(\[3, 4, 4, 6\], 6, none, 23)

Yes.

### md:added(\[4, 4, 6\], 9, none, 23)

Yes.

### md:added(\[4, 6\], 13, none, 23)

Yes.

### md:added(\[6\], 17, none, 23)

Yes.

### md:added("\[\]", 23, none, 23)

Yes.
