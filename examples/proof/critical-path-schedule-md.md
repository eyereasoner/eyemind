# Proof in Logic Markdown

## Answers

### schedule(?task, ?start, ?finish)

- schedule(requirements, 0, 2)
- schedule(architecture, 2, 5)
- schedule(api, 2, 4)
- schedule(database, 5, 9)
- schedule(backend, 9, 15)
- schedule(frontend, 4, 9)
- schedule(authentication, 5, 8)
- schedule(integration, 15, 19)
- schedule(security review, 19, 22)
- schedule(load test, 19, 21)
- schedule(launch, 22, 23)

### finish(?end)

- finish(23)

### critical(?task)

- critical(launch)
- critical(security review)
- critical(integration)
- critical(backend)
- critical(database)
- critical(architecture)
- critical(requirements)

## Check results

### schedule(?task, ?start, ?finish)

- [x] schedule(requirements, 0, 2)
- [x] schedule(architecture, 2, 5)
- [x] schedule(api, 2, 4)
- [x] schedule(database, 5, 9)
- [x] schedule(backend, 9, 15)
- [x] schedule(frontend, 4, 9)
- [x] schedule(authentication, 5, 8)
- [x] schedule(integration, 15, 19)
- [x] schedule(security review, 19, 22)
- [x] schedule(load test, 19, 21)
- [x] schedule(launch, 22, 23)

### finish(?end)

- [x] finish(23)

## Steps

### question 1(requirements, 0, 2)

Clause 34, line 90:

?task = requirements, ?start = 0, ?finish = 2

- schedule(requirements, 0, 2)

### schedule(requirements, 0, 2)

Clause 29, line 60:

?task = requirements, ?days = 2, ?sum = ?A, ?n = ?B, `List0` = \[2\], ?finish = 2, ?start = 0

- task(requirements, 2)
- every ?A for done(?B, requirements, ?A), ?sum must be a number or a date: \[2\]
- 2 = max(\[2\])
- ?finish must be a number
- ?days must be a number
- 0 = 2 - 2

### 2 = max(\[2\])

Clause 233:

`A` = 2, `As` = "\[\]", `V` = 2

- md:furthest(max, "\[\]", 2, 2)

### question 1(architecture, 2, 5)

Clause 34, line 90:

?task = architecture, ?start = 2, ?finish = 5

- schedule(architecture, 2, 5)

### schedule(architecture, 2, 5)

Clause 29, line 60:

?task = architecture, ?days = 3, ?sum = ?A, ?n = ?B, `List0` = \[3, 5\], ?finish = 5, ?start = 2

- task(architecture, 3)
- every ?A for done(?B, architecture, ?A), ?sum must be a number or a date: \[3, 5\]
- 5 = max(\[3, 5\])
- ?finish must be a number
- ?days must be a number
- 2 = 5 - 3

### 5 = max(\[3, 5\])

Clause 233:

`A` = 3, `As` = \[5\], `V` = 5

- md:furthest(max, \[5\], 3, 5)

### question 1(api, 2, 4)

Clause 34, line 90:

?task = api, ?start = 2, ?finish = 4

- schedule(api, 2, 4)

### schedule(api, 2, 4)

Clause 29, line 60:

?task = api, ?days = 2, ?sum = ?A, ?n = ?B, `List0` = \[2, 4\], ?finish = 4, ?start = 2

- task(api, 2)
- every ?A for done(?B, api, ?A), ?sum must be a number or a date: \[2, 4\]
- 4 = max(\[2, 4\])
- ?finish must be a number
- ?days must be a number
- 2 = 4 - 2

### 4 = max(\[2, 4\])

Clause 233:

`A` = 2, `As` = \[4\], `V` = 4

- md:furthest(max, \[4\], 2, 4)

### question 1(database, 5, 9)

Clause 34, line 90:

?task = database, ?start = 5, ?finish = 9

- schedule(database, 5, 9)

### schedule(database, 5, 9)

Clause 29, line 60:

?task = database, ?days = 4, ?sum = ?A, ?n = ?B, `List0` = \[4, 7, 9\], ?finish = 9, ?start = 5

- task(database, 4)
- every ?A for done(?B, database, ?A), ?sum must be a number or a date: \[4, 7, 9\]
- 9 = max(\[4, 7, 9\])
- ?finish must be a number
- ?days must be a number
- 5 = 9 - 4

### 9 = max(\[4, 7, 9\])

Clause 233:

`A` = 4, `As` = \[7, 9\], `V` = 9

- md:furthest(max, \[7, 9\], 4, 9)

### question 1(backend, 9, 15)

Clause 34, line 90:

?task = backend, ?start = 9, ?finish = 15

- schedule(backend, 9, 15)

### schedule(backend, 9, 15)

Clause 29, line 60:

?task = backend, ?days = 6, ?sum = ?A, ?n = ?B, `List0` = \[6, 8, 10, 10, 13, 15\], ?finish = 15, ?start = 9

- task(backend, 6)
- every ?A for done(?B, backend, ?A), ?sum must be a number or a date: \[6, 8, 10, 10, 13, 15\]
- 15 = max(\[6, 8, 10, 10, 13, 15\])
- ?finish must be a number
- ?days must be a number
- 9 = 15 - 6

### 15 = max(\[6, 8, 10, 10, 13, 15\])

Clause 233:

`A` = 6, `As` = \[8, 10, 10, 13, 15\], `V` = 15

- md:furthest(max, \[8, 10, 10, 13, 15\], 6, 15)

### question 1(frontend, 4, 9)

Clause 34, line 90:

?task = frontend, ?start = 4, ?finish = 9

- schedule(frontend, 4, 9)

### schedule(frontend, 4, 9)

Clause 29, line 60:

?task = frontend, ?days = 5, ?sum = ?A, ?n = ?B, `List0` = \[5, 7, 9\], ?finish = 9, ?start = 4

- task(frontend, 5)
- every ?A for done(?B, frontend, ?A), ?sum must be a number or a date: \[5, 7, 9\]
- 9 = max(\[5, 7, 9\])
- ?finish must be a number
- ?days must be a number
- 4 = 9 - 5

### 9 = max(\[5, 7, 9\])

Clause 233:

`A` = 5, `As` = \[7, 9\], `V` = 9

- md:furthest(max, \[7, 9\], 5, 9)

### question 1(authentication, 5, 8)

Clause 34, line 90:

?task = authentication, ?start = 5, ?finish = 8

- schedule(authentication, 5, 8)

### schedule(authentication, 5, 8)

Clause 29, line 60:

?task = authentication, ?days = 3, ?sum = ?A, ?n = ?B, `List0` = \[3, 6, 8\], ?finish = 8, ?start = 5

- task(authentication, 3)
- every ?A for done(?B, authentication, ?A), ?sum must be a number or a date: \[3, 6, 8\]
- 8 = max(\[3, 6, 8\])
- ?finish must be a number
- ?days must be a number
- 5 = 8 - 3

### 8 = max(\[3, 6, 8\])

Clause 233:

`A` = 3, `As` = \[6, 8\], `V` = 8

- md:furthest(max, \[6, 8\], 3, 8)

### question 1(integration, 15, 19)

Clause 34, line 90:

?task = integration, ?start = 15, ?finish = 19

- schedule(integration, 15, 19)

### schedule(integration, 15, 19)

Clause 29, line 60:

?task = integration, ?days = 4, ?sum = ?A, ?n = ?B, `List0` = \[4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], ?finish = 19, ?start = 15

- task(integration, 4)
- every ?A for done(?B, integration, ?A), ?sum must be a number or a date: \[4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\]
- 19 = max(\[4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\])
- ?finish must be a number
- ?days must be a number
- 15 = 19 - 4

### 19 = max(\[4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\])

Clause 233:

`A` = 4, `As` = \[7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], `V` = 19

- md:furthest(max, \[7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 4, 19)

### question 1(security review, 19, 22)

Clause 34, line 90:

?task = security review, ?start = 19, ?finish = 22

- schedule(security review, 19, 22)

### schedule(security review, 19, 22)

Clause 29, line 60:

?task = security review, ?days = 3, ?sum = ?A, ?n = ?B, `List0` = \[3, 7, 10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], ?finish = 22, ?start = 19

- task(security review, 3)
- every ?A for done(?B, security review, ?A), ?sum must be a number or a date: \[3, 7, 10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\]
- 22 = max(\[3, 7, 10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\])
- ?finish must be a number
- ?days must be a number
- 19 = 22 - 3

### 22 = max(\[3, 7, 10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\])

Clause 233:

`A` = 3, `As` = \[7, 10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], `V` = 22

- md:furthest(max, \[7, 10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 3, 22)

### question 1(load test, 19, 21)

Clause 34, line 90:

?task = load test, ?start = 19, ?finish = 21

- schedule(load test, 19, 21)

### schedule(load test, 19, 21)

Clause 29, line 60:

?task = load test, ?days = 2, ?sum = ?A, ?n = ?B, `List0` = \[2, 6, 9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], ?finish = 21, ?start = 19

- task(load test, 2)
- every ?A for done(?B, load test, ?A), ?sum must be a number or a date: \[2, 6, 9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\]
- 21 = max(\[2, 6, 9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\])
- ?finish must be a number
- ?days must be a number
- 19 = 21 - 2

### 21 = max(\[2, 6, 9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\])

Clause 233:

`A` = 2, `As` = \[6, 9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], `V` = 21

- md:furthest(max, \[6, 9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 2, 21)

### question 1(launch, 22, 23)

Clause 34, line 90:

?task = launch, ?start = 22, ?finish = 23

- schedule(launch, 22, 23)

### schedule(launch, 22, 23)

Clause 29, line 60:

?task = launch, ?days = 1, ?sum = ?A, ?n = ?B, `List0` = \[1, 3, 4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?finish = 23, ?start = 22

- task(launch, 1)
- every ?A for done(?B, launch, ?A), ?sum must be a number or a date: \[1, 3, 4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\]
- 23 = max(\[1, 3, 4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\])
- ?finish must be a number
- ?days must be a number
- 22 = 23 - 1

### 23 = max(\[1, 3, 4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\])

Clause 233:

`A` = 1, `As` = \[3, 4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], `V` = 23

- md:furthest(max, \[3, 4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 1, 23)

### done(0, requirements, 2)

Clause 27, line 45:

?task = requirements, ?days = 2

- task(requirements, 2)

### done(0, architecture, 3)

Clause 27, line 45:

?task = architecture, ?days = 3

- task(architecture, 3)

### done(0, api, 2)

Clause 27, line 45:

?task = api, ?days = 2

- task(api, 2)

### done(0, database, 4)

Clause 27, line 45:

?task = database, ?days = 4

- task(database, 4)

### done(0, backend, 6)

Clause 27, line 45:

?task = backend, ?days = 6

- task(backend, 6)

### done(0, frontend, 5)

Clause 27, line 45:

?task = frontend, ?days = 5

- task(frontend, 5)

### done(0, authentication, 3)

Clause 27, line 45:

?task = authentication, ?days = 3

- task(authentication, 3)

### done(0, integration, 4)

Clause 27, line 45:

?task = integration, ?days = 4

- task(integration, 4)

### done(0, security review, 3)

Clause 27, line 45:

?task = security review, ?days = 3

- task(security review, 3)

### done(0, load test, 2)

Clause 27, line 45:

?task = load test, ?days = 2

- task(load test, 2)

### done(0, launch, 1)

Clause 27, line 45:

?task = launch, ?days = 1

- task(launch, 1)

### done(1, architecture, 5)

Clause 28, line 49:

?n = 0, ?first = requirements, ?sum = 2, ?task = architecture, ?days = 3, ?next = 1, ?total = 5

- done(0, requirements, 2)
- after(architecture, requirements)
- task(architecture, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 5 = 2 + 3

### done(1, api, 4)

Clause 28, line 49:

?n = 0, ?first = requirements, ?sum = 2, ?task = api, ?days = 2, ?next = 1, ?total = 4

- done(0, requirements, 2)
- after(api, requirements)
- task(api, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 4 = 2 + 2

### done(1, database, 7)

Clause 28, line 49:

?n = 0, ?first = architecture, ?sum = 3, ?task = database, ?days = 4, ?next = 1, ?total = 7

- done(0, architecture, 3)
- after(database, architecture)
- task(database, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 3 + 4

### done(1, authentication, 6)

Clause 28, line 49:

?n = 0, ?first = architecture, ?sum = 3, ?task = authentication, ?days = 3, ?next = 1, ?total = 6

- done(0, architecture, 3)
- after(authentication, architecture)
- task(authentication, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 6 = 3 + 3

### done(1, backend, 8)

Clause 28, line 49:

?n = 0, ?first = api, ?sum = 2, ?task = backend, ?days = 6, ?next = 1, ?total = 8

- done(0, api, 2)
- after(backend, api)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 8 = 2 + 6

### done(1, frontend, 7)

Clause 28, line 49:

?n = 0, ?first = api, ?sum = 2, ?task = frontend, ?days = 5, ?next = 1, ?total = 7

- done(0, api, 2)
- after(frontend, api)
- task(frontend, 5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 2 + 5

### done(1, backend, 10)

Clause 28, line 49:

?n = 0, ?first = database, ?sum = 4, ?task = backend, ?days = 6, ?next = 1, ?total = 10

- done(0, database, 4)
- after(backend, database)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 4 + 6

### done(1, integration, 10)

Clause 28, line 49:

?n = 0, ?first = backend, ?sum = 6, ?task = integration, ?days = 4, ?next = 1, ?total = 10

- done(0, backend, 6)
- after(integration, backend)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 6 + 4

### done(1, integration, 9)

Clause 28, line 49:

?n = 0, ?first = frontend, ?sum = 5, ?task = integration, ?days = 4, ?next = 1, ?total = 9

- done(0, frontend, 5)
- after(integration, frontend)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 9 = 5 + 4

### done(1, integration, 7)

Clause 28, line 49:

?n = 0, ?first = authentication, ?sum = 3, ?task = integration, ?days = 4, ?next = 1, ?total = 7

- done(0, authentication, 3)
- after(integration, authentication)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 3 + 4

### done(1, security review, 7)

Clause 28, line 49:

?n = 0, ?first = integration, ?sum = 4, ?task = security review, ?days = 3, ?next = 1, ?total = 7

- done(0, integration, 4)
- after(security review, integration)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 4 + 3

### done(1, load test, 6)

Clause 28, line 49:

?n = 0, ?first = integration, ?sum = 4, ?task = load test, ?days = 2, ?next = 1, ?total = 6

- done(0, integration, 4)
- after(load test, integration)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 6 = 4 + 2

### done(1, launch, 4)

Clause 28, line 49:

?n = 0, ?first = security review, ?sum = 3, ?task = launch, ?days = 1, ?next = 1, ?total = 4

- done(0, security review, 3)
- after(launch, security review)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 4 = 3 + 1

### done(1, launch, 3)

Clause 28, line 49:

?n = 0, ?first = load test, ?sum = 2, ?task = launch, ?days = 1, ?next = 1, ?total = 3

- done(0, load test, 2)
- after(launch, load test)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 11
- ?sum must be a number
- ?days must be a number
- 3 = 2 + 1

### done(2, database, 9)

Clause 28, line 49:

?n = 1, ?first = architecture, ?sum = 5, ?task = database, ?days = 4, ?next = 2, ?total = 9

- done(1, architecture, 5)
- after(database, architecture)
- task(database, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 9 = 5 + 4

### done(2, authentication, 8)

Clause 28, line 49:

?n = 1, ?first = architecture, ?sum = 5, ?task = authentication, ?days = 3, ?next = 2, ?total = 8

- done(1, architecture, 5)
- after(authentication, architecture)
- task(authentication, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 8 = 5 + 3

### done(2, backend, 10)

Clause 28, line 49:

?n = 1, ?first = api, ?sum = 4, ?task = backend, ?days = 6, ?next = 2, ?total = 10

- done(1, api, 4)
- after(backend, api)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 4 + 6

### done(2, frontend, 9)

Clause 28, line 49:

?n = 1, ?first = api, ?sum = 4, ?task = frontend, ?days = 5, ?next = 2, ?total = 9

- done(1, api, 4)
- after(frontend, api)
- task(frontend, 5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 9 = 4 + 5

### done(2, backend, 13)

Clause 28, line 49:

?n = 1, ?first = database, ?sum = 7, ?task = backend, ?days = 6, ?next = 2, ?total = 13

- done(1, database, 7)
- after(backend, database)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 7 + 6

### done(2, integration, 10)

Clause 28, line 49:

?n = 1, ?first = authentication, ?sum = 6, ?task = integration, ?days = 4, ?next = 2, ?total = 10

- done(1, authentication, 6)
- after(integration, authentication)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 6 + 4

### done(2, integration, 12)

Clause 28, line 49:

?n = 1, ?first = backend, ?sum = 8, ?task = integration, ?days = 4, ?next = 2, ?total = 12

- done(1, backend, 8)
- after(integration, backend)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 8 + 4

### done(2, integration, 11)

Clause 28, line 49:

?n = 1, ?first = frontend, ?sum = 7, ?task = integration, ?days = 4, ?next = 2, ?total = 11

- done(1, frontend, 7)
- after(integration, frontend)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 11 = 7 + 4

### done(2, integration, 14)

Clause 28, line 49:

?n = 1, ?first = backend, ?sum = 10, ?task = integration, ?days = 4, ?next = 2, ?total = 14

- done(1, backend, 10)
- after(integration, backend)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 10 + 4

### done(2, security review, 13)

Clause 28, line 49:

?n = 1, ?first = integration, ?sum = 10, ?task = security review, ?days = 3, ?next = 2, ?total = 13

- done(1, integration, 10)
- after(security review, integration)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 10 + 3

### done(2, load test, 12)

Clause 28, line 49:

?n = 1, ?first = integration, ?sum = 10, ?task = load test, ?days = 2, ?next = 2, ?total = 12

- done(1, integration, 10)
- after(load test, integration)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 10 + 2

### done(2, security review, 12)

Clause 28, line 49:

?n = 1, ?first = integration, ?sum = 9, ?task = security review, ?days = 3, ?next = 2, ?total = 12

- done(1, integration, 9)
- after(security review, integration)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 9 + 3

### done(2, load test, 11)

Clause 28, line 49:

?n = 1, ?first = integration, ?sum = 9, ?task = load test, ?days = 2, ?next = 2, ?total = 11

- done(1, integration, 9)
- after(load test, integration)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 11 = 9 + 2

### done(2, security review, 10)

Clause 28, line 49:

?n = 1, ?first = integration, ?sum = 7, ?task = security review, ?days = 3, ?next = 2, ?total = 10

- done(1, integration, 7)
- after(security review, integration)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 7 + 3

### done(2, load test, 9)

Clause 28, line 49:

?n = 1, ?first = integration, ?sum = 7, ?task = load test, ?days = 2, ?next = 2, ?total = 9

- done(1, integration, 7)
- after(load test, integration)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 9 = 7 + 2

### done(2, launch, 8)

Clause 28, line 49:

?n = 1, ?first = security review, ?sum = 7, ?task = launch, ?days = 1, ?next = 2, ?total = 8

- done(1, security review, 7)
- after(launch, security review)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 8 = 7 + 1

### done(2, launch, 7)

Clause 28, line 49:

?n = 1, ?first = load test, ?sum = 6, ?task = launch, ?days = 1, ?next = 2, ?total = 7

- done(1, load test, 6)
- after(launch, load test)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 11
- ?sum must be a number
- ?days must be a number
- 7 = 6 + 1

### done(3, backend, 15)

Clause 28, line 49:

?n = 2, ?first = database, ?sum = 9, ?task = backend, ?days = 6, ?next = 3, ?total = 15

- done(2, database, 9)
- after(backend, database)
- task(backend, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 9 + 6

### done(3, integration, 12)

Clause 28, line 49:

?n = 2, ?first = authentication, ?sum = 8, ?task = integration, ?days = 4, ?next = 3, ?total = 12

- done(2, authentication, 8)
- after(integration, authentication)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 8 + 4

### done(3, integration, 14)

Clause 28, line 49:

?n = 2, ?first = backend, ?sum = 10, ?task = integration, ?days = 4, ?next = 3, ?total = 14

- done(2, backend, 10)
- after(integration, backend)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 10 + 4

### done(3, integration, 13)

Clause 28, line 49:

?n = 2, ?first = frontend, ?sum = 9, ?task = integration, ?days = 4, ?next = 3, ?total = 13

- done(2, frontend, 9)
- after(integration, frontend)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 9 + 4

### done(3, integration, 17)

Clause 28, line 49:

?n = 2, ?first = backend, ?sum = 13, ?task = integration, ?days = 4, ?next = 3, ?total = 17

- done(2, backend, 13)
- after(integration, backend)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 13 + 4

### done(3, security review, 13)

Clause 28, line 49:

?n = 2, ?first = integration, ?sum = 10, ?task = security review, ?days = 3, ?next = 3, ?total = 13

- done(2, integration, 10)
- after(security review, integration)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 10 + 3

### done(3, load test, 12)

Clause 28, line 49:

?n = 2, ?first = integration, ?sum = 10, ?task = load test, ?days = 2, ?next = 3, ?total = 12

- done(2, integration, 10)
- after(load test, integration)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 10 + 2

### done(3, security review, 15)

Clause 28, line 49:

?n = 2, ?first = integration, ?sum = 12, ?task = security review, ?days = 3, ?next = 3, ?total = 15

- done(2, integration, 12)
- after(security review, integration)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 12 + 3

### done(3, load test, 14)

Clause 28, line 49:

?n = 2, ?first = integration, ?sum = 12, ?task = load test, ?days = 2, ?next = 3, ?total = 14

- done(2, integration, 12)
- after(load test, integration)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 12 + 2

### done(3, security review, 14)

Clause 28, line 49:

?n = 2, ?first = integration, ?sum = 11, ?task = security review, ?days = 3, ?next = 3, ?total = 14

- done(2, integration, 11)
- after(security review, integration)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 11 + 3

### done(3, load test, 13)

Clause 28, line 49:

?n = 2, ?first = integration, ?sum = 11, ?task = load test, ?days = 2, ?next = 3, ?total = 13

- done(2, integration, 11)
- after(load test, integration)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 11 + 2

### done(3, security review, 17)

Clause 28, line 49:

?n = 2, ?first = integration, ?sum = 14, ?task = security review, ?days = 3, ?next = 3, ?total = 17

- done(2, integration, 14)
- after(security review, integration)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 14 + 3

### done(3, load test, 16)

Clause 28, line 49:

?n = 2, ?first = integration, ?sum = 14, ?task = load test, ?days = 2, ?next = 3, ?total = 16

- done(2, integration, 14)
- after(load test, integration)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 16 = 14 + 2

### done(3, launch, 14)

Clause 28, line 49:

?n = 2, ?first = security review, ?sum = 13, ?task = launch, ?days = 1, ?next = 3, ?total = 14

- done(2, security review, 13)
- after(launch, security review)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 13 + 1

### done(3, launch, 13)

Clause 28, line 49:

?n = 2, ?first = load test, ?sum = 12, ?task = launch, ?days = 1, ?next = 3, ?total = 13

- done(2, load test, 12)
- after(launch, load test)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 12 + 1

### done(3, launch, 12)

Clause 28, line 49:

?n = 2, ?first = load test, ?sum = 11, ?task = launch, ?days = 1, ?next = 3, ?total = 12

- done(2, load test, 11)
- after(launch, load test)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 12 = 11 + 1

### done(3, launch, 11)

Clause 28, line 49:

?n = 2, ?first = security review, ?sum = 10, ?task = launch, ?days = 1, ?next = 3, ?total = 11

- done(2, security review, 10)
- after(launch, security review)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 11 = 10 + 1

### done(3, launch, 10)

Clause 28, line 49:

?n = 2, ?first = load test, ?sum = 9, ?task = launch, ?days = 1, ?next = 3, ?total = 10

- done(2, load test, 9)
- after(launch, load test)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 11
- ?sum must be a number
- ?days must be a number
- 10 = 9 + 1

### done(4, integration, 19)

Clause 28, line 49:

?n = 3, ?first = backend, ?sum = 15, ?task = integration, ?days = 4, ?next = 4, ?total = 19

- done(3, backend, 15)
- after(integration, backend)
- task(integration, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 19 = 15 + 4

### done(4, security review, 15)

Clause 28, line 49:

?n = 3, ?first = integration, ?sum = 12, ?task = security review, ?days = 3, ?next = 4, ?total = 15

- done(3, integration, 12)
- after(security review, integration)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 12 + 3

### done(4, load test, 14)

Clause 28, line 49:

?n = 3, ?first = integration, ?sum = 12, ?task = load test, ?days = 2, ?next = 4, ?total = 14

- done(3, integration, 12)
- after(load test, integration)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 12 + 2

### done(4, security review, 17)

Clause 28, line 49:

?n = 3, ?first = integration, ?sum = 14, ?task = security review, ?days = 3, ?next = 4, ?total = 17

- done(3, integration, 14)
- after(security review, integration)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 14 + 3

### done(4, load test, 16)

Clause 28, line 49:

?n = 3, ?first = integration, ?sum = 14, ?task = load test, ?days = 2, ?next = 4, ?total = 16

- done(3, integration, 14)
- after(load test, integration)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 16 = 14 + 2

### done(4, security review, 16)

Clause 28, line 49:

?n = 3, ?first = integration, ?sum = 13, ?task = security review, ?days = 3, ?next = 4, ?total = 16

- done(3, integration, 13)
- after(security review, integration)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 16 = 13 + 3

### done(4, load test, 15)

Clause 28, line 49:

?n = 3, ?first = integration, ?sum = 13, ?task = load test, ?days = 2, ?next = 4, ?total = 15

- done(3, integration, 13)
- after(load test, integration)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 13 + 2

### done(4, security review, 20)

Clause 28, line 49:

?n = 3, ?first = integration, ?sum = 17, ?task = security review, ?days = 3, ?next = 4, ?total = 20

- done(3, integration, 17)
- after(security review, integration)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 20 = 17 + 3

### done(4, load test, 19)

Clause 28, line 49:

?n = 3, ?first = integration, ?sum = 17, ?task = load test, ?days = 2, ?next = 4, ?total = 19

- done(3, integration, 17)
- after(load test, integration)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 19 = 17 + 2

### done(4, launch, 14)

Clause 28, line 49:

?n = 3, ?first = security review, ?sum = 13, ?task = launch, ?days = 1, ?next = 4, ?total = 14

- done(3, security review, 13)
- after(launch, security review)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 14 = 13 + 1

### done(4, launch, 13)

Clause 28, line 49:

?n = 3, ?first = load test, ?sum = 12, ?task = launch, ?days = 1, ?next = 4, ?total = 13

- done(3, load test, 12)
- after(launch, load test)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 13 = 12 + 1

### done(4, launch, 16)

Clause 28, line 49:

?n = 3, ?first = security review, ?sum = 15, ?task = launch, ?days = 1, ?next = 4, ?total = 16

- done(3, security review, 15)
- after(launch, security review)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 16 = 15 + 1

### done(4, launch, 15)

Clause 28, line 49:

?n = 3, ?first = load test, ?sum = 14, ?task = launch, ?days = 1, ?next = 4, ?total = 15

- done(3, load test, 14)
- after(launch, load test)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 14 + 1

### done(4, launch, 18)

Clause 28, line 49:

?n = 3, ?first = security review, ?sum = 17, ?task = launch, ?days = 1, ?next = 4, ?total = 18

- done(3, security review, 17)
- after(launch, security review)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 18 = 17 + 1

### done(4, launch, 17)

Clause 28, line 49:

?n = 3, ?first = load test, ?sum = 16, ?task = launch, ?days = 1, ?next = 4, ?total = 17

- done(3, load test, 16)
- after(launch, load test)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 16 + 1

### done(5, security review, 22)

Clause 28, line 49:

?n = 4, ?first = integration, ?sum = 19, ?task = security review, ?days = 3, ?next = 5, ?total = 22

- done(4, integration, 19)
- after(security review, integration)
- task(security review, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 22 = 19 + 3

### done(5, load test, 21)

Clause 28, line 49:

?n = 4, ?first = integration, ?sum = 19, ?task = load test, ?days = 2, ?next = 5, ?total = 21

- done(4, integration, 19)
- after(load test, integration)
- task(load test, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 21 = 19 + 2

### done(5, launch, 16)

Clause 28, line 49:

?n = 4, ?first = security review, ?sum = 15, ?task = launch, ?days = 1, ?next = 5, ?total = 16

- done(4, security review, 15)
- after(launch, security review)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 16 = 15 + 1

### done(5, launch, 15)

Clause 28, line 49:

?n = 4, ?first = load test, ?sum = 14, ?task = launch, ?days = 1, ?next = 5, ?total = 15

- done(4, load test, 14)
- after(launch, load test)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 15 = 14 + 1

### done(5, launch, 18)

Clause 28, line 49:

?n = 4, ?first = security review, ?sum = 17, ?task = launch, ?days = 1, ?next = 5, ?total = 18

- done(4, security review, 17)
- after(launch, security review)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 18 = 17 + 1

### done(5, launch, 17)

Clause 28, line 49:

?n = 4, ?first = load test, ?sum = 16, ?task = launch, ?days = 1, ?next = 5, ?total = 17

- done(4, load test, 16)
- after(launch, load test)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 17 = 16 + 1

### done(5, launch, 21)

Clause 28, line 49:

?n = 4, ?first = security review, ?sum = 20, ?task = launch, ?days = 1, ?next = 5, ?total = 21

- done(4, security review, 20)
- after(launch, security review)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 21 = 20 + 1

### done(5, launch, 20)

Clause 28, line 49:

?n = 4, ?first = load test, ?sum = 19, ?task = launch, ?days = 1, ?next = 5, ?total = 20

- done(4, load test, 19)
- after(launch, load test)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 11
- ?sum must be a number
- ?days must be a number
- 20 = 19 + 1

### done(6, launch, 23)

Clause 28, line 49:

?n = 5, ?first = security review, ?sum = 22, ?task = launch, ?days = 1, ?next = 6, ?total = 23

- done(5, security review, 22)
- after(launch, security review)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 11
- ?sum must be a number
- ?days must be a number
- 23 = 22 + 1

### done(6, launch, 22)

Clause 28, line 49:

?n = 5, ?first = load test, ?sum = 21, ?task = launch, ?days = 1, ?next = 6, ?total = 22

- done(5, load test, 21)
- after(launch, load test)
- task(launch, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 11
- ?sum must be a number
- ?days must be a number
- 22 = 21 + 1

### question 2(23)

Clause 36, line 91:

?end = 23

- finish(23)

### finish(23)

Clause 30, line 66:

?task = launch, ?start = 22, ?end = 23

- last(launch)
- schedule(launch, 22, 23)

### question 3(launch)

Clause 38, line 92:

?task = launch

- critical(launch)

### critical(launch)

Clause 32, line 79:

?task = launch

- last(launch)

### question 3(security review)

Clause 38, line 92:

?task = security review

- critical(security review)

### critical(security review)

Clause 33, line 83:

?task = launch, ?first = security review

- critical(launch)
- kept(launch, security review)

### kept(launch, security review)

Clause 31, line 73:

?task = launch, ?first = security review, ?start = 19, ?moment = 22, ?finish = 23

- after(launch, security review)
- schedule(security review, 19, 22)
- schedule(launch, 22, 23)

### question 3(integration)

Clause 38, line 92:

?task = integration

- critical(integration)

### critical(integration)

Clause 33, line 83:

?task = security review, ?first = integration

- critical(security review)
- kept(security review, integration)

### kept(security review, integration)

Clause 31, line 73:

?task = security review, ?first = integration, ?start = 15, ?moment = 19, ?finish = 22

- after(security review, integration)
- schedule(integration, 15, 19)
- schedule(security review, 19, 22)

### question 3(backend)

Clause 38, line 92:

?task = backend

- critical(backend)

### critical(backend)

Clause 33, line 83:

?task = integration, ?first = backend

- critical(integration)
- kept(integration, backend)

### kept(integration, backend)

Clause 31, line 73:

?task = integration, ?first = backend, ?start = 9, ?moment = 15, ?finish = 19

- after(integration, backend)
- schedule(backend, 9, 15)
- schedule(integration, 15, 19)

### question 3(database)

Clause 38, line 92:

?task = database

- critical(database)

### critical(database)

Clause 33, line 83:

?task = backend, ?first = database

- critical(backend)
- kept(backend, database)

### kept(backend, database)

Clause 31, line 73:

?task = backend, ?first = database, ?start = 5, ?moment = 9, ?finish = 15

- after(backend, database)
- schedule(database, 5, 9)
- schedule(backend, 9, 15)

### question 3(architecture)

Clause 38, line 92:

?task = architecture

- critical(architecture)

### critical(architecture)

Clause 33, line 83:

?task = database, ?first = architecture

- critical(database)
- kept(database, architecture)

### kept(database, architecture)

Clause 31, line 73:

?task = database, ?first = architecture, ?start = 2, ?moment = 5, ?finish = 9

- after(database, architecture)
- schedule(architecture, 2, 5)
- schedule(database, 5, 9)

### question 3(requirements)

Clause 38, line 92:

?task = requirements

- critical(requirements)

### critical(requirements)

Clause 33, line 83:

?task = architecture, ?first = requirements

- critical(architecture)
- kept(architecture, requirements)

### kept(architecture, requirements)

Clause 31, line 73:

?task = architecture, ?first = requirements, ?start = 0, ?moment = 2, ?finish = 5

- after(architecture, requirements)
- schedule(requirements, 0, 2)
- schedule(architecture, 2, 5)

### kept(api, requirements)

Clause 31, line 73:

?task = api, ?first = requirements, ?start = 0, ?moment = 2, ?finish = 4

- after(api, requirements)
- schedule(requirements, 0, 2)
- schedule(api, 2, 4)

### kept(frontend, api)

Clause 31, line 73:

?task = frontend, ?first = api, ?start = 2, ?moment = 4, ?finish = 9

- after(frontend, api)
- schedule(api, 2, 4)
- schedule(frontend, 4, 9)

### kept(authentication, architecture)

Clause 31, line 73:

?task = authentication, ?first = architecture, ?start = 2, ?moment = 5, ?finish = 8

- after(authentication, architecture)
- schedule(architecture, 2, 5)
- schedule(authentication, 5, 8)

### kept(load test, integration)

Clause 31, line 73:

?task = load test, ?first = integration, ?start = 15, ?moment = 19, ?finish = 21

- after(load test, integration)
- schedule(integration, 15, 19)
- schedule(load test, 19, 21)

### check 1 holds(requirements, 0, 2)

Clause 40, line 98:

?task = requirements, ?start = 0, ?finish = 2, ?first = ?C, `List0` = "\[\]", `Total0` = 0

- schedule(requirements, 0, 2)
- every ?C for kept(requirements, ?C): \[\]
- 0 = count(\[\])
- ?start must be a number
- 0 \>= min(0, 1)

### check 1 holds(architecture, 2, 5)

Clause 40, line 98:

?task = architecture, ?start = 2, ?finish = 5, ?first = ?C, `List0` = \[requirements\], `Total0` = 1

- schedule(architecture, 2, 5)
- every ?C for kept(architecture, ?C): \[requirements\]
- 1 = count(\[requirements\])
- ?start must be a number
- 1 \>= min(2, 1)

### check 1 holds(api, 2, 4)

Clause 40, line 98:

?task = api, ?start = 2, ?finish = 4, ?first = ?C, `List0` = \[requirements\], `Total0` = 1

- schedule(api, 2, 4)
- every ?C for kept(api, ?C): \[requirements\]
- 1 = count(\[requirements\])
- ?start must be a number
- 1 \>= min(2, 1)

### check 1 holds(database, 5, 9)

Clause 40, line 98:

?task = database, ?start = 5, ?finish = 9, ?first = ?C, `List0` = \[architecture\], `Total0` = 1

- schedule(database, 5, 9)
- every ?C for kept(database, ?C): \[architecture\]
- 1 = count(\[architecture\])
- ?start must be a number
- 1 \>= min(5, 1)

### check 1 holds(backend, 9, 15)

Clause 40, line 98:

?task = backend, ?start = 9, ?finish = 15, ?first = ?C, `List0` = \[database\], `Total0` = 1

- schedule(backend, 9, 15)
- every ?C for kept(backend, ?C): \[database\]
- 1 = count(\[database\])
- ?start must be a number
- 1 \>= min(9, 1)

### check 1 holds(frontend, 4, 9)

Clause 40, line 98:

?task = frontend, ?start = 4, ?finish = 9, ?first = ?C, `List0` = \[api\], `Total0` = 1

- schedule(frontend, 4, 9)
- every ?C for kept(frontend, ?C): \[api\]
- 1 = count(\[api\])
- ?start must be a number
- 1 \>= min(4, 1)

### check 1 holds(authentication, 5, 8)

Clause 40, line 98:

?task = authentication, ?start = 5, ?finish = 8, ?first = ?C, `List0` = \[architecture\], `Total0` = 1

- schedule(authentication, 5, 8)
- every ?C for kept(authentication, ?C): \[architecture\]
- 1 = count(\[architecture\])
- ?start must be a number
- 1 \>= min(5, 1)

### check 1 holds(integration, 15, 19)

Clause 40, line 98:

?task = integration, ?start = 15, ?finish = 19, ?first = ?C, `List0` = \[backend\], `Total0` = 1

- schedule(integration, 15, 19)
- every ?C for kept(integration, ?C): \[backend\]
- 1 = count(\[backend\])
- ?start must be a number
- 1 \>= min(15, 1)

### check 1 holds(security review, 19, 22)

Clause 40, line 98:

?task = security review, ?start = 19, ?finish = 22, ?first = ?C, `List0` = \[integration\], `Total0` = 1

- schedule(security review, 19, 22)
- every ?C for kept(security review, ?C): \[integration\]
- 1 = count(\[integration\])
- ?start must be a number
- 1 \>= min(19, 1)

### check 1 holds(load test, 19, 21)

Clause 40, line 98:

?task = load test, ?start = 19, ?finish = 21, ?first = ?C, `List0` = \[integration\], `Total0` = 1

- schedule(load test, 19, 21)
- every ?C for kept(load test, ?C): \[integration\]
- 1 = count(\[integration\])
- ?start must be a number
- 1 \>= min(19, 1)

### check 1 holds(launch, 22, 23)

Clause 40, line 98:

?task = launch, ?start = 22, ?finish = 23, ?first = ?C, `List0` = \[security review\], `Total0` = 1

- schedule(launch, 22, 23)
- every ?C for kept(launch, ?C): \[security review\]
- 1 = count(\[security review\])
- ?start must be a number
- 1 \>= min(22, 1)

### check 2 holds(23)

Clause 44, line 104:

?end = 23, ?days = ?D, ?task = ?E, `List0` = \[1, 2, 3, 3, 4, 4, 6\], `Total0` = 23

- finish(23)
- every ?D for critical(?E), task(?E, ?D), ?days must be a number: \[1, 2, 3, 3, 4, 4, 6\]
- 23 = sum(\[1, 2, 3, 3, 4, 4, 6\])
- ?end must be a number
- 23 = 23

### 23 = sum(\[1, 2, 3, 3, 4, 4, 6\])

Clause 226:

`L` = \[1, 2, 3, 3, 4, 4, 6\], `N` = 23

- md:added(\[1, 2, 3, 3, 4, 4, 6\], 0, none, 23)

## Derived facts

### question 1(?F, ?G, ?H)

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

### schedule(?F, ?G, ?H)

- schedule(requirements, 0, 2)
- schedule(architecture, 2, 5)
- schedule(api, 2, 4)
- schedule(database, 5, 9)
- schedule(backend, 9, 15)
- schedule(frontend, 4, 9)
- schedule(authentication, 5, 8)
- schedule(integration, 15, 19)
- schedule(security review, 19, 22)
- schedule(load test, 19, 21)
- schedule(launch, 22, 23)

### done(?F, ?G, ?H)

- done(0, requirements, 2)
- done(0, architecture, 3)
- done(0, api, 2)
- done(0, database, 4)
- done(0, backend, 6)
- done(0, frontend, 5)
- done(0, authentication, 3)
- done(0, integration, 4)
- done(0, security review, 3)
- done(0, load test, 2)
- done(0, launch, 1)
- done(1, architecture, 5)
- done(1, api, 4)
- done(1, database, 7)
- done(1, authentication, 6)
- done(1, backend, 8)
- done(1, frontend, 7)
- done(1, backend, 10)
- done(1, integration, 10)
- done(1, integration, 9)
- done(1, integration, 7)
- done(1, security review, 7)
- done(1, load test, 6)
- done(1, launch, 4)
- done(1, launch, 3)
- done(2, database, 9)
- done(2, authentication, 8)
- done(2, backend, 10)
- done(2, frontend, 9)
- done(2, backend, 13)
- done(2, integration, 10)
- done(2, integration, 12)
- done(2, integration, 11)
- done(2, integration, 14)
- done(2, security review, 13)
- done(2, load test, 12)
- done(2, security review, 12)
- done(2, load test, 11)
- done(2, security review, 10)
- done(2, load test, 9)
- done(2, launch, 8)
- done(2, launch, 7)
- done(3, backend, 15)
- done(3, integration, 12)
- done(3, integration, 14)
- done(3, integration, 13)
- done(3, integration, 17)
- done(3, security review, 13)
- done(3, load test, 12)
- done(3, security review, 15)
- done(3, load test, 14)
- done(3, security review, 14)
- done(3, load test, 13)
- done(3, security review, 17)
- done(3, load test, 16)
- done(3, launch, 14)
- done(3, launch, 13)
- done(3, launch, 12)
- done(3, launch, 11)
- done(3, launch, 10)
- done(4, integration, 19)
- done(4, security review, 15)
- done(4, load test, 14)
- done(4, security review, 17)
- done(4, load test, 16)
- done(4, security review, 16)
- done(4, load test, 15)
- done(4, security review, 20)
- done(4, load test, 19)
- done(4, launch, 14)
- done(4, launch, 13)
- done(4, launch, 16)
- done(4, launch, 15)
- done(4, launch, 18)
- done(4, launch, 17)
- done(5, security review, 22)
- done(5, load test, 21)
- done(5, launch, 16)
- done(5, launch, 15)
- done(5, launch, 18)
- done(5, launch, 17)
- done(5, launch, 21)
- done(5, launch, 20)
- done(6, launch, 23)
- done(6, launch, 22)

### question 2(?F)

- question 2(23)

### finish(?F)

- finish(23)

### question 3(?F)

- question 3(launch)
- question 3(security review)
- question 3(integration)
- question 3(backend)
- question 3(database)
- question 3(architecture)
- question 3(requirements)

### critical(?F)

- critical(launch)
- critical(security review)
- critical(integration)
- critical(backend)
- critical(database)
- critical(architecture)
- critical(requirements)

### kept(?F, ?G)

- kept(architecture, requirements)
- kept(api, requirements)
- kept(database, architecture)
- kept(backend, database)
- kept(frontend, api)
- kept(authentication, architecture)
- kept(integration, backend)
- kept(security review, integration)
- kept(load test, integration)
- kept(launch, security review)

### check 1 holds(?F, ?G, ?H)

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

### check 1 fails(?F, ?G, ?H)

No answers.

### check 2 holds(?F)

- check 2 holds(23)

### check 2 fails(?F)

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

### schedule(?D, ?E, ?F)

- schedule(requirements, 0, 2)
- schedule(architecture, 2, 5)
- schedule(api, 2, 4)
- schedule(database, 5, 9)
- schedule(backend, 9, 15)
- schedule(frontend, 4, 9)
- schedule(authentication, 5, 8)
- schedule(integration, 15, 19)
- schedule(security review, 19, 22)
- schedule(load test, 19, 21)
- schedule(launch, 22, 23)

### done(?G, requirements, ?H)

- done(0, requirements, 2)

### md:ordered(2)

Yes.

### md:number(2)

Yes.

### md:max(\[2\], ?I)

- md:max(\[2\], 2)

### md:is(?J, md:native(`sub(2, 2)`, \[2, 2\]))

- md:is(0, md:native(`sub(2, 2)`, \[2, 2\]))

### md:eval(md:native(`sub(2, 2)`, \[2, 2\]), ?K)

- md:eval(md:native(`sub(2, 2)`, \[2, 2\]), 0)

### md:all\_native(\[2, 2\])

Yes.

### md:all\_native("\[\]")

Yes.

### done(?G, architecture, ?H)

- done(0, architecture, 3)
- done(1, architecture, 5)

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:max(\[3, 5\], ?I)

- md:max(\[3, 5\], 5)

### md:is(?J, md:native(`sub(5, 3)`, \[5, 3\]))

- md:is(2, md:native(`sub(5, 3)`, \[5, 3\]))

### md:eval(md:native(`sub(5, 3)`, \[5, 3\]), ?L)

- md:eval(md:native(`sub(5, 3)`, \[5, 3\]), 2)

### md:all\_native(\[5, 3\])

Yes.

### done(?G, api, ?H)

- done(0, api, 2)
- done(1, api, 4)

### md:ordered(4)

Yes.

### md:number(4)

Yes.

### md:max(\[2, 4\], ?I)

- md:max(\[2, 4\], 4)

### md:is(?J, md:native(`sub(4, 2)`, \[4, 2\]))

- md:is(2, md:native(`sub(4, 2)`, \[4, 2\]))

### md:eval(md:native(`sub(4, 2)`, \[4, 2\]), ?M)

- md:eval(md:native(`sub(4, 2)`, \[4, 2\]), 2)

### md:all\_native(\[4, 2\])

Yes.

### done(?G, database, ?H)

- done(0, database, 4)
- done(1, database, 7)
- done(2, database, 9)

### md:ordered(7)

Yes.

### md:number(7)

Yes.

### md:ordered(9)

Yes.

### md:number(9)

Yes.

### md:max(\[4, 7, 9\], ?I)

- md:max(\[4, 7, 9\], 9)

### md:is(?J, md:native(`sub(9, 4)`, \[9, 4\]))

- md:is(5, md:native(`sub(9, 4)`, \[9, 4\]))

### md:eval(md:native(`sub(9, 4)`, \[9, 4\]), ?N)

- md:eval(md:native(`sub(9, 4)`, \[9, 4\]), 5)

### md:all\_native(\[9, 4\])

Yes.

### done(?G, backend, ?H)

- done(0, backend, 6)
- done(1, backend, 8)
- done(1, backend, 10)
- done(2, backend, 10)
- done(2, backend, 13)
- done(3, backend, 15)

### md:ordered(6)

Yes.

### md:number(6)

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

### md:max(\[6, 8, 10, 10, 13, 15\], ?I)

- md:max(\[6, 8, 10, 10, 13, 15\], 15)

### md:is(?J, md:native(`sub(15, 6)`, \[15, 6\]))

- md:is(9, md:native(`sub(15, 6)`, \[15, 6\]))

### md:eval(md:native(`sub(15, 6)`, \[15, 6\]), ?O)

- md:eval(md:native(`sub(15, 6)`, \[15, 6\]), 9)

### md:all\_native(\[15, 6\])

Yes.

### done(?G, frontend, ?H)

- done(0, frontend, 5)
- done(1, frontend, 7)
- done(2, frontend, 9)

### md:max(\[5, 7, 9\], ?I)

- md:max(\[5, 7, 9\], 9)

### md:is(?J, md:native(`sub(9, 5)`, \[9, 5\]))

- md:is(4, md:native(`sub(9, 5)`, \[9, 5\]))

### md:eval(md:native(`sub(9, 5)`, \[9, 5\]), ?P)

- md:eval(md:native(`sub(9, 5)`, \[9, 5\]), 4)

### md:all\_native(\[9, 5\])

Yes.

### done(?G, authentication, ?H)

- done(0, authentication, 3)
- done(1, authentication, 6)
- done(2, authentication, 8)

### md:max(\[3, 6, 8\], ?I)

- md:max(\[3, 6, 8\], 8)

### md:is(?J, md:native(`sub(8, 3)`, \[8, 3\]))

- md:is(5, md:native(`sub(8, 3)`, \[8, 3\]))

### md:eval(md:native(`sub(8, 3)`, \[8, 3\]), ?Q)

- md:eval(md:native(`sub(8, 3)`, \[8, 3\]), 5)

### md:all\_native(\[8, 3\])

Yes.

### done(?G, integration, ?H)

- done(0, integration, 4)
- done(1, integration, 10)
- done(1, integration, 9)
- done(1, integration, 7)
- done(2, integration, 10)
- done(2, integration, 12)
- done(2, integration, 11)
- done(2, integration, 14)
- done(3, integration, 12)
- done(3, integration, 14)
- done(3, integration, 13)
- done(3, integration, 17)
- done(4, integration, 19)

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

### md:max(\[4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], ?I)

- md:max(\[4, 7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 19)

### md:is(?J, md:native(`sub(19, 4)`, \[19, 4\]))

- md:is(15, md:native(`sub(19, 4)`, \[19, 4\]))

### md:eval(md:native(`sub(19, 4)`, \[19, 4\]), ?R)

- md:eval(md:native(`sub(19, 4)`, \[19, 4\]), 15)

### md:all\_native(\[19, 4\])

Yes.

### done(?G, security review, ?H)

- done(0, security review, 3)
- done(1, security review, 7)
- done(2, security review, 13)
- done(2, security review, 12)
- done(2, security review, 10)
- done(3, security review, 13)
- done(3, security review, 15)
- done(3, security review, 14)
- done(3, security review, 17)
- done(4, security review, 15)
- done(4, security review, 17)
- done(4, security review, 16)
- done(4, security review, 20)
- done(5, security review, 22)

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

### md:max(\[3, 7, 10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], ?I)

- md:max(\[3, 7, 10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 22)

### md:is(?J, md:native(`sub(22, 3)`, \[22, 3\]))

- md:is(19, md:native(`sub(22, 3)`, \[22, 3\]))

### md:eval(md:native(`sub(22, 3)`, \[22, 3\]), ?S)

- md:eval(md:native(`sub(22, 3)`, \[22, 3\]), 19)

### md:all\_native(\[22, 3\])

Yes.

### done(?G, load test, ?H)

- done(0, load test, 2)
- done(1, load test, 6)
- done(2, load test, 12)
- done(2, load test, 11)
- done(2, load test, 9)
- done(3, load test, 12)
- done(3, load test, 14)
- done(3, load test, 13)
- done(3, load test, 16)
- done(4, load test, 14)
- done(4, load test, 16)
- done(4, load test, 15)
- done(4, load test, 19)
- done(5, load test, 21)

### md:ordered(21)

Yes.

### md:number(21)

Yes.

### md:max(\[2, 6, 9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], ?I)

- md:max(\[2, 6, 9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 21)

### md:is(?J, md:native(`sub(21, 2)`, \[21, 2\]))

- md:is(19, md:native(`sub(21, 2)`, \[21, 2\]))

### md:eval(md:native(`sub(21, 2)`, \[21, 2\]), ?T)

- md:eval(md:native(`sub(21, 2)`, \[21, 2\]), 19)

### md:all\_native(\[21, 2\])

Yes.

### done(?G, launch, ?H)

- done(0, launch, 1)
- done(1, launch, 4)
- done(1, launch, 3)
- done(2, launch, 8)
- done(2, launch, 7)
- done(3, launch, 14)
- done(3, launch, 13)
- done(3, launch, 12)
- done(3, launch, 11)
- done(3, launch, 10)
- done(4, launch, 14)
- done(4, launch, 13)
- done(4, launch, 16)
- done(4, launch, 15)
- done(4, launch, 18)
- done(4, launch, 17)
- done(5, launch, 16)
- done(5, launch, 15)
- done(5, launch, 18)
- done(5, launch, 17)
- done(5, launch, 21)
- done(5, launch, 20)
- done(6, launch, 23)
- done(6, launch, 22)

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:ordered(18)

Yes.

### md:number(18)

Yes.

### md:ordered(23)

Yes.

### md:number(23)

Yes.

### md:max(\[1, 3, 4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?I)

- md:max(\[1, 3, 4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 23)

### md:is(?J, md:native(`sub(23, 1)`, \[23, 1\]))

- md:is(22, md:native(`sub(23, 1)`, \[23, 1\]))

### md:eval(md:native(`sub(23, 1)`, \[23, 1\]), ?U)

- md:eval(md:native(`sub(23, 1)`, \[23, 1\]), 22)

### md:all\_native(\[23, 1\])

Yes.

### md:furthest(max, \[3, 4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 1, ?V)

- md:furthest(max, \[3, 4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 1, 23)

### md:run(max, \[3, 4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?W, ?X)

No answers.

### md:further(max, 3, 1, ?Y)

- md:further(max, 3, 1, 3)

### md:apply(max, \[3, 1\], ?Z)

- md:apply(max, \[3, 1\], 3)

### md:calculate(max, \[3, 1\], ?A1)

- md:calculate(max, \[3, 1\], 3)

### md:order(3, 1, ?B1)

- md:order(3, 1, "\>")

### md:srl\_compare(3, 1, ?C1)

- md:srl\_compare(3, 1, "\>")

### md:furthest(max, \[4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 3, ?D1)

- md:furthest(max, \[4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 3, 23)

### md:run(max, \[4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?E1, ?F1)

No answers.

### md:further(max, 4, 3, ?G1)

- md:further(max, 4, 3, 4)

### md:apply(max, \[4, 3\], ?H1)

- md:apply(max, \[4, 3\], 4)

### md:calculate(max, \[4, 3\], ?I1)

- md:calculate(max, \[4, 3\], 4)

### md:order(4, 3, ?J1)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?K1)

- md:srl\_compare(4, 3, "\>")

### md:furthest(max, \[7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 4, ?L1)

- md:furthest(max, \[7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 4, 23)

### md:run(max, \[7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?M1, ?N1)

No answers.

### md:further(max, 7, 4, ?O1)

- md:further(max, 7, 4, 7)

### md:apply(max, \[7, 4\], ?P1)

- md:apply(max, \[7, 4\], 7)

### md:calculate(max, \[7, 4\], ?Q1)

- md:calculate(max, \[7, 4\], 7)

### md:order(7, 4, ?R1)

- md:order(7, 4, "\>")

### md:srl\_compare(7, 4, ?S1)

- md:srl\_compare(7, 4, "\>")

### md:furthest(max, \[8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 7, ?T1)

- md:furthest(max, \[8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 7, 23)

### md:run(max, \[8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?U1, ?V1)

No answers.

### md:further(max, 8, 7, ?W1)

- md:further(max, 8, 7, 8)

### md:apply(max, \[8, 7\], ?X1)

- md:apply(max, \[8, 7\], 8)

### md:calculate(max, \[8, 7\], ?Y1)

- md:calculate(max, \[8, 7\], 8)

### md:order(8, 7, ?Z1)

- md:order(8, 7, "\>")

### md:srl\_compare(8, 7, ?A2)

- md:srl\_compare(8, 7, "\>")

### md:furthest(max, \[10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 8, ?B2)

- md:furthest(max, \[10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 8, 23)

### md:run(max, \[10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?C2, ?D2)

No answers.

### md:further(max, 10, 8, ?E2)

- md:further(max, 10, 8, 10)

### md:apply(max, \[10, 8\], ?F2)

- md:apply(max, \[10, 8\], 10)

### md:calculate(max, \[10, 8\], ?G2)

- md:calculate(max, \[10, 8\], 10)

### md:order(10, 8, ?H2)

- md:order(10, 8, "\>")

### md:srl\_compare(10, 8, ?I2)

- md:srl\_compare(10, 8, "\>")

### md:furthest(max, \[11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 10, ?J2)

- md:furthest(max, \[11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 10, 23)

### md:run(max, \[11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?K2, ?L2)

No answers.

### md:further(max, 11, 10, ?M2)

- md:further(max, 11, 10, 11)

### md:apply(max, \[11, 10\], ?N2)

- md:apply(max, \[11, 10\], 11)

### md:calculate(max, \[11, 10\], ?O2)

- md:calculate(max, \[11, 10\], 11)

### md:order(11, 10, ?P2)

- md:order(11, 10, "\>")

### md:srl\_compare(11, 10, ?Q2)

- md:srl\_compare(11, 10, "\>")

### md:furthest(max, \[12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 11, ?R2)

- md:furthest(max, \[12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 11, 23)

### md:run(max, \[12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?S2, ?T2)

No answers.

### md:further(max, 12, 11, ?U2)

- md:further(max, 12, 11, 12)

### md:apply(max, \[12, 11\], ?V2)

- md:apply(max, \[12, 11\], 12)

### md:calculate(max, \[12, 11\], ?W2)

- md:calculate(max, \[12, 11\], 12)

### md:order(12, 11, ?X2)

- md:order(12, 11, "\>")

### md:srl\_compare(12, 11, ?Y2)

- md:srl\_compare(12, 11, "\>")

### md:furthest(max, \[13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 12, ?Z2)

- md:furthest(max, \[13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 12, 23)

### md:run(max, \[13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?A3, ?B3)

No answers.

### md:further(max, 13, 12, ?C3)

- md:further(max, 13, 12, 13)

### md:apply(max, \[13, 12\], ?D3)

- md:apply(max, \[13, 12\], 13)

### md:calculate(max, \[13, 12\], ?E3)

- md:calculate(max, \[13, 12\], 13)

### md:order(13, 12, ?F3)

- md:order(13, 12, "\>")

### md:srl\_compare(13, 12, ?G3)

- md:srl\_compare(13, 12, "\>")

### md:furthest(max, \[13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 13, ?H3)

- md:furthest(max, \[13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 13, 23)

### md:run(max, \[13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?I3, ?J3)

No answers.

### md:further(max, 13, 13, ?K3)

- md:further(max, 13, 13, 13)

### md:apply(max, \[13, 13\], ?L3)

- md:apply(max, \[13, 13\], 13)

### md:calculate(max, \[13, 13\], ?M3)

- md:calculate(max, \[13, 13\], 13)

### md:order(13, 13, ?N3)

- md:order(13, 13, "=")

### md:srl\_compare(13, 13, ?O3)

- md:srl\_compare(13, 13, "=")

### md:furthest(max, \[14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 13, ?P3)

- md:furthest(max, \[14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 13, 23)

### md:run(max, \[14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?Q3, ?R3)

No answers.

### md:further(max, 14, 13, ?S3)

- md:further(max, 14, 13, 14)

### md:apply(max, \[14, 13\], ?T3)

- md:apply(max, \[14, 13\], 14)

### md:calculate(max, \[14, 13\], ?U3)

- md:calculate(max, \[14, 13\], 14)

### md:order(14, 13, ?V3)

- md:order(14, 13, "\>")

### md:srl\_compare(14, 13, ?W3)

- md:srl\_compare(14, 13, "\>")

### md:furthest(max, \[14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 14, ?X3)

- md:furthest(max, \[14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 14, 23)

### md:run(max, \[14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?Y3, ?Z3)

No answers.

### md:further(max, 14, 14, ?A4)

- md:further(max, 14, 14, 14)

### md:apply(max, \[14, 14\], ?B4)

- md:apply(max, \[14, 14\], 14)

### md:calculate(max, \[14, 14\], ?C4)

- md:calculate(max, \[14, 14\], 14)

### md:order(14, 14, ?D4)

- md:order(14, 14, "=")

### md:srl\_compare(14, 14, ?E4)

- md:srl\_compare(14, 14, "=")

### md:furthest(max, \[15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 14, ?F4)

- md:furthest(max, \[15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 14, 23)

### md:run(max, \[15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?G4, ?H4)

No answers.

### md:further(max, 15, 14, ?I4)

- md:further(max, 15, 14, 15)

### md:apply(max, \[15, 14\], ?J4)

- md:apply(max, \[15, 14\], 15)

### md:calculate(max, \[15, 14\], ?K4)

- md:calculate(max, \[15, 14\], 15)

### md:order(15, 14, ?L4)

- md:order(15, 14, "\>")

### md:srl\_compare(15, 14, ?M4)

- md:srl\_compare(15, 14, "\>")

### md:furthest(max, \[15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 15, ?N4)

- md:furthest(max, \[15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 15, 23)

### md:run(max, \[15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?O4, ?P4)

No answers.

### md:further(max, 15, 15, ?Q4)

- md:further(max, 15, 15, 15)

### md:apply(max, \[15, 15\], ?R4)

- md:apply(max, \[15, 15\], 15)

### md:calculate(max, \[15, 15\], ?S4)

- md:calculate(max, \[15, 15\], 15)

### md:order(15, 15, ?T4)

- md:order(15, 15, "=")

### md:srl\_compare(15, 15, ?U4)

- md:srl\_compare(15, 15, "=")

### md:furthest(max, \[16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 15, ?V4)

- md:furthest(max, \[16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 15, 23)

### md:run(max, \[16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], ?W4, ?X4)

No answers.

### md:further(max, 16, 15, ?Y4)

- md:further(max, 16, 15, 16)

### md:apply(max, \[16, 15\], ?Z4)

- md:apply(max, \[16, 15\], 16)

### md:calculate(max, \[16, 15\], ?A5)

- md:calculate(max, \[16, 15\], 16)

### md:order(16, 15, ?B5)

- md:order(16, 15, "\>")

### md:srl\_compare(16, 15, ?C5)

- md:srl\_compare(16, 15, "\>")

### md:furthest(max, \[16, 17, 17, 18, 18, 20, 21, 22, 23\], 16, ?D5)

- md:furthest(max, \[16, 17, 17, 18, 18, 20, 21, 22, 23\], 16, 23)

### md:run(max, \[16, 17, 17, 18, 18, 20, 21, 22, 23\], ?E5, ?F5)

No answers.

### md:further(max, 16, 16, ?G5)

- md:further(max, 16, 16, 16)

### md:apply(max, \[16, 16\], ?H5)

- md:apply(max, \[16, 16\], 16)

### md:calculate(max, \[16, 16\], ?I5)

- md:calculate(max, \[16, 16\], 16)

### md:order(16, 16, ?J5)

- md:order(16, 16, "=")

### md:srl\_compare(16, 16, ?K5)

- md:srl\_compare(16, 16, "=")

### md:furthest(max, \[17, 17, 18, 18, 20, 21, 22, 23\], 16, ?L5)

- md:furthest(max, \[17, 17, 18, 18, 20, 21, 22, 23\], 16, 23)

### md:run(max, \[17, 17, 18, 18, 20, 21, 22, 23\], ?M5, ?N5)

No answers.

### md:further(max, 17, 16, ?O5)

- md:further(max, 17, 16, 17)

### md:apply(max, \[17, 16\], ?P5)

- md:apply(max, \[17, 16\], 17)

### md:calculate(max, \[17, 16\], ?Q5)

- md:calculate(max, \[17, 16\], 17)

### md:order(17, 16, ?R5)

- md:order(17, 16, "\>")

### md:srl\_compare(17, 16, ?S5)

- md:srl\_compare(17, 16, "\>")

### md:furthest(max, \[17, 18, 18, 20, 21, 22, 23\], 17, ?T5)

- md:furthest(max, \[17, 18, 18, 20, 21, 22, 23\], 17, 23)

### md:run(max, \[17, 18, 18, 20, 21, 22, 23\], ?U5, ?V5)

No answers.

### md:further(max, 17, 17, ?W5)

- md:further(max, 17, 17, 17)

### md:apply(max, \[17, 17\], ?X5)

- md:apply(max, \[17, 17\], 17)

### md:calculate(max, \[17, 17\], ?Y5)

- md:calculate(max, \[17, 17\], 17)

### md:order(17, 17, ?Z5)

- md:order(17, 17, "=")

### md:srl\_compare(17, 17, ?A6)

- md:srl\_compare(17, 17, "=")

### md:furthest(max, \[18, 18, 20, 21, 22, 23\], 17, ?B6)

- md:furthest(max, \[18, 18, 20, 21, 22, 23\], 17, 23)

### md:run(max, \[18, 18, 20, 21, 22, 23\], ?C6, ?D6)

No answers.

### md:further(max, 18, 17, ?E6)

- md:further(max, 18, 17, 18)

### md:apply(max, \[18, 17\], ?F6)

- md:apply(max, \[18, 17\], 18)

### md:calculate(max, \[18, 17\], ?G6)

- md:calculate(max, \[18, 17\], 18)

### md:order(18, 17, ?H6)

- md:order(18, 17, "\>")

### md:srl\_compare(18, 17, ?I6)

- md:srl\_compare(18, 17, "\>")

### md:furthest(max, \[18, 20, 21, 22, 23\], 18, ?J6)

- md:furthest(max, \[18, 20, 21, 22, 23\], 18, 23)

### md:run(max, \[18, 20, 21, 22, 23\], ?K6, ?L6)

No answers.

### md:further(max, 18, 18, ?M6)

- md:further(max, 18, 18, 18)

### md:apply(max, \[18, 18\], ?N6)

- md:apply(max, \[18, 18\], 18)

### md:calculate(max, \[18, 18\], ?O6)

- md:calculate(max, \[18, 18\], 18)

### md:order(18, 18, ?P6)

- md:order(18, 18, "=")

### md:srl\_compare(18, 18, ?Q6)

- md:srl\_compare(18, 18, "=")

### md:furthest(max, \[20, 21, 22, 23\], 18, ?R6)

- md:furthest(max, \[20, 21, 22, 23\], 18, 23)

### md:run(max, \[20, 21, 22, 23\], ?S6, ?T6)

No answers.

### md:further(max, 20, 18, ?U6)

- md:further(max, 20, 18, 20)

### md:apply(max, \[20, 18\], ?V6)

- md:apply(max, \[20, 18\], 20)

### md:calculate(max, \[20, 18\], ?W6)

- md:calculate(max, \[20, 18\], 20)

### md:order(20, 18, ?X6)

- md:order(20, 18, "\>")

### md:srl\_compare(20, 18, ?Y6)

- md:srl\_compare(20, 18, "\>")

### md:furthest(max, \[21, 22, 23\], 20, ?Z6)

- md:furthest(max, \[21, 22, 23\], 20, 23)

### md:run(max, \[21, 22, 23\], ?A7, ?B7)

No answers.

### md:further(max, 21, 20, ?C7)

- md:further(max, 21, 20, 21)

### md:apply(max, \[21, 20\], ?D7)

- md:apply(max, \[21, 20\], 21)

### md:calculate(max, \[21, 20\], ?E7)

- md:calculate(max, \[21, 20\], 21)

### md:order(21, 20, ?F7)

- md:order(21, 20, "\>")

### md:srl\_compare(21, 20, ?G7)

- md:srl\_compare(21, 20, "\>")

### md:furthest(max, \[22, 23\], 21, ?H7)

- md:furthest(max, \[22, 23\], 21, 23)

### md:run(max, \[22, 23\], ?I7, ?J7)

No answers.

### md:further(max, 22, 21, ?K7)

- md:further(max, 22, 21, 22)

### md:apply(max, \[22, 21\], ?L7)

- md:apply(max, \[22, 21\], 22)

### md:calculate(max, \[22, 21\], ?M7)

- md:calculate(max, \[22, 21\], 22)

### md:order(22, 21, ?N7)

- md:order(22, 21, "\>")

### md:srl\_compare(22, 21, ?O7)

- md:srl\_compare(22, 21, "\>")

### md:furthest(max, \[23\], 22, ?P7)

- md:furthest(max, \[23\], 22, 23)

### md:run(max, \[23\], ?Q7, ?R7)

No answers.

### md:further(max, 23, 22, ?S7)

- md:further(max, 23, 22, 23)

### md:apply(max, \[23, 22\], ?T7)

- md:apply(max, \[23, 22\], 23)

### md:calculate(max, \[23, 22\], ?U7)

- md:calculate(max, \[23, 22\], 23)

### md:order(23, 22, ?V7)

- md:order(23, 22, "\>")

### md:srl\_compare(23, 22, ?W7)

- md:srl\_compare(23, 22, "\>")

### md:furthest(max, "\[\]", 23, ?X7)

- md:furthest(max, "\[\]", 23, 23)

### md:furthest(max, \[6, 9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 2, ?Y7)

- md:furthest(max, \[6, 9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 2, 21)

### md:run(max, \[6, 9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], ?Z7, ?A8)

No answers.

### md:further(max, 6, 2, ?B8)

- md:further(max, 6, 2, 6)

### md:apply(max, \[6, 2\], ?C8)

- md:apply(max, \[6, 2\], 6)

### md:calculate(max, \[6, 2\], ?D8)

- md:calculate(max, \[6, 2\], 6)

### md:order(6, 2, ?E8)

- md:order(6, 2, "\>")

### md:srl\_compare(6, 2, ?F8)

- md:srl\_compare(6, 2, "\>")

### md:furthest(max, \[9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 6, ?G8)

- md:furthest(max, \[9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 6, 21)

### md:run(max, \[9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], ?H8, ?I8)

No answers.

### md:further(max, 9, 6, ?J8)

- md:further(max, 9, 6, 9)

### md:apply(max, \[9, 6\], ?K8)

- md:apply(max, \[9, 6\], 9)

### md:calculate(max, \[9, 6\], ?L8)

- md:calculate(max, \[9, 6\], 9)

### md:order(9, 6, ?M8)

- md:order(9, 6, "\>")

### md:srl\_compare(9, 6, ?N8)

- md:srl\_compare(9, 6, "\>")

### md:furthest(max, \[11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 9, ?O8)

- md:furthest(max, \[11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 9, 21)

### md:run(max, \[11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], ?P8, ?Q8)

No answers.

### md:further(max, 11, 9, ?R8)

- md:further(max, 11, 9, 11)

### md:apply(max, \[11, 9\], ?S8)

- md:apply(max, \[11, 9\], 11)

### md:calculate(max, \[11, 9\], ?T8)

- md:calculate(max, \[11, 9\], 11)

### md:order(11, 9, ?U8)

- md:order(11, 9, "\>")

### md:srl\_compare(11, 9, ?V8)

- md:srl\_compare(11, 9, "\>")

### md:furthest(max, \[12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 11, ?W8)

- md:furthest(max, \[12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 11, 21)

### md:run(max, \[12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], ?X8, ?Y8)

No answers.

### md:furthest(max, \[12, 13, 14, 14, 15, 16, 16, 19, 21\], 12, ?Z8)

- md:furthest(max, \[12, 13, 14, 14, 15, 16, 16, 19, 21\], 12, 21)

### md:run(max, \[12, 13, 14, 14, 15, 16, 16, 19, 21\], ?A9, ?B9)

No answers.

### md:further(max, 12, 12, ?C9)

- md:further(max, 12, 12, 12)

### md:apply(max, \[12, 12\], ?D9)

- md:apply(max, \[12, 12\], 12)

### md:calculate(max, \[12, 12\], ?E9)

- md:calculate(max, \[12, 12\], 12)

### md:order(12, 12, ?F9)

- md:order(12, 12, "=")

### md:srl\_compare(12, 12, ?G9)

- md:srl\_compare(12, 12, "=")

### md:furthest(max, \[13, 14, 14, 15, 16, 16, 19, 21\], 12, ?H9)

- md:furthest(max, \[13, 14, 14, 15, 16, 16, 19, 21\], 12, 21)

### md:run(max, \[13, 14, 14, 15, 16, 16, 19, 21\], ?I9, ?J9)

No answers.

### md:furthest(max, \[14, 14, 15, 16, 16, 19, 21\], 13, ?K9)

- md:furthest(max, \[14, 14, 15, 16, 16, 19, 21\], 13, 21)

### md:run(max, \[14, 14, 15, 16, 16, 19, 21\], ?L9, ?M9)

No answers.

### md:furthest(max, \[14, 15, 16, 16, 19, 21\], 14, ?N9)

- md:furthest(max, \[14, 15, 16, 16, 19, 21\], 14, 21)

### md:run(max, \[14, 15, 16, 16, 19, 21\], ?O9, ?P9)

No answers.

### md:furthest(max, \[15, 16, 16, 19, 21\], 14, ?Q9)

- md:furthest(max, \[15, 16, 16, 19, 21\], 14, 21)

### md:run(max, \[15, 16, 16, 19, 21\], ?R9, ?S9)

No answers.

### md:furthest(max, \[16, 16, 19, 21\], 15, ?T9)

- md:furthest(max, \[16, 16, 19, 21\], 15, 21)

### md:run(max, \[16, 16, 19, 21\], ?U9, ?V9)

No answers.

### md:furthest(max, \[16, 19, 21\], 16, ?W9)

- md:furthest(max, \[16, 19, 21\], 16, 21)

### md:run(max, \[16, 19, 21\], ?X9, ?Y9)

No answers.

### md:furthest(max, \[19, 21\], 16, ?Z9)

- md:furthest(max, \[19, 21\], 16, 21)

### md:run(max, \[19, 21\], ?A10, ?B10)

No answers.

### md:further(max, 19, 16, ?C10)

- md:further(max, 19, 16, 19)

### md:apply(max, \[19, 16\], ?D10)

- md:apply(max, \[19, 16\], 19)

### md:calculate(max, \[19, 16\], ?E10)

- md:calculate(max, \[19, 16\], 19)

### md:order(19, 16, ?F10)

- md:order(19, 16, "\>")

### md:srl\_compare(19, 16, ?G10)

- md:srl\_compare(19, 16, "\>")

### md:furthest(max, \[21\], 19, ?H10)

- md:furthest(max, \[21\], 19, 21)

### md:run(max, \[21\], ?I10, ?J10)

No answers.

### md:further(max, 21, 19, ?K10)

- md:further(max, 21, 19, 21)

### md:apply(max, \[21, 19\], ?L10)

- md:apply(max, \[21, 19\], 21)

### md:calculate(max, \[21, 19\], ?M10)

- md:calculate(max, \[21, 19\], 21)

### md:order(21, 19, ?N10)

- md:order(21, 19, "\>")

### md:srl\_compare(21, 19, ?O10)

- md:srl\_compare(21, 19, "\>")

### md:furthest(max, "\[\]", 21, ?P10)

- md:furthest(max, "\[\]", 21, 21)

### md:furthest(max, \[7, 10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 3, ?Q10)

- md:furthest(max, \[7, 10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 3, 22)

### md:run(max, \[7, 10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], ?R10, ?S10)

No answers.

### md:further(max, 7, 3, ?T10)

- md:further(max, 7, 3, 7)

### md:apply(max, \[7, 3\], ?U10)

- md:apply(max, \[7, 3\], 7)

### md:calculate(max, \[7, 3\], ?V10)

- md:calculate(max, \[7, 3\], 7)

### md:order(7, 3, ?W10)

- md:order(7, 3, "\>")

### md:srl\_compare(7, 3, ?X10)

- md:srl\_compare(7, 3, "\>")

### md:furthest(max, \[10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 7, ?Y10)

- md:furthest(max, \[10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 7, 22)

### md:run(max, \[10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], ?Z10, ?A11)

No answers.

### md:further(max, 10, 7, ?B11)

- md:further(max, 10, 7, 10)

### md:apply(max, \[10, 7\], ?C11)

- md:apply(max, \[10, 7\], 10)

### md:calculate(max, \[10, 7\], ?D11)

- md:calculate(max, \[10, 7\], 10)

### md:order(10, 7, ?E11)

- md:order(10, 7, "\>")

### md:srl\_compare(10, 7, ?F11)

- md:srl\_compare(10, 7, "\>")

### md:furthest(max, \[12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 10, ?G11)

- md:furthest(max, \[12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 10, 22)

### md:run(max, \[12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], ?H11, ?I11)

No answers.

### md:further(max, 12, 10, ?J11)

- md:further(max, 12, 10, 12)

### md:apply(max, \[12, 10\], ?K11)

- md:apply(max, \[12, 10\], 12)

### md:calculate(max, \[12, 10\], ?L11)

- md:calculate(max, \[12, 10\], 12)

### md:order(12, 10, ?M11)

- md:order(12, 10, "\>")

### md:srl\_compare(12, 10, ?N11)

- md:srl\_compare(12, 10, "\>")

### md:furthest(max, \[13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 12, ?O11)

- md:furthest(max, \[13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 12, 22)

### md:run(max, \[13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], ?P11, ?Q11)

No answers.

### md:furthest(max, \[13, 14, 15, 15, 16, 17, 17, 20, 22\], 13, ?R11)

- md:furthest(max, \[13, 14, 15, 15, 16, 17, 17, 20, 22\], 13, 22)

### md:run(max, \[13, 14, 15, 15, 16, 17, 17, 20, 22\], ?S11, ?T11)

No answers.

### md:furthest(max, \[14, 15, 15, 16, 17, 17, 20, 22\], 13, ?U11)

- md:furthest(max, \[14, 15, 15, 16, 17, 17, 20, 22\], 13, 22)

### md:run(max, \[14, 15, 15, 16, 17, 17, 20, 22\], ?V11, ?W11)

No answers.

### md:furthest(max, \[15, 15, 16, 17, 17, 20, 22\], 14, ?X11)

- md:furthest(max, \[15, 15, 16, 17, 17, 20, 22\], 14, 22)

### md:run(max, \[15, 15, 16, 17, 17, 20, 22\], ?Y11, ?Z11)

No answers.

### md:furthest(max, \[15, 16, 17, 17, 20, 22\], 15, ?A12)

- md:furthest(max, \[15, 16, 17, 17, 20, 22\], 15, 22)

### md:run(max, \[15, 16, 17, 17, 20, 22\], ?B12, ?C12)

No answers.

### md:furthest(max, \[16, 17, 17, 20, 22\], 15, ?D12)

- md:furthest(max, \[16, 17, 17, 20, 22\], 15, 22)

### md:run(max, \[16, 17, 17, 20, 22\], ?E12, ?F12)

No answers.

### md:furthest(max, \[17, 17, 20, 22\], 16, ?G12)

- md:furthest(max, \[17, 17, 20, 22\], 16, 22)

### md:run(max, \[17, 17, 20, 22\], ?H12, ?I12)

No answers.

### md:furthest(max, \[17, 20, 22\], 17, ?J12)

- md:furthest(max, \[17, 20, 22\], 17, 22)

### md:run(max, \[17, 20, 22\], ?K12, ?L12)

No answers.

### md:furthest(max, \[20, 22\], 17, ?M12)

- md:furthest(max, \[20, 22\], 17, 22)

### md:run(max, \[20, 22\], ?N12, ?O12)

No answers.

### md:further(max, 20, 17, ?P12)

- md:further(max, 20, 17, 20)

### md:apply(max, \[20, 17\], ?Q12)

- md:apply(max, \[20, 17\], 20)

### md:calculate(max, \[20, 17\], ?R12)

- md:calculate(max, \[20, 17\], 20)

### md:order(20, 17, ?S12)

- md:order(20, 17, "\>")

### md:srl\_compare(20, 17, ?T12)

- md:srl\_compare(20, 17, "\>")

### md:furthest(max, \[22\], 20, ?U12)

- md:furthest(max, \[22\], 20, 22)

### md:run(max, \[22\], ?V12, ?W12)

No answers.

### md:further(max, 22, 20, ?X12)

- md:further(max, 22, 20, 22)

### md:apply(max, \[22, 20\], ?Y12)

- md:apply(max, \[22, 20\], 22)

### md:calculate(max, \[22, 20\], ?Z12)

- md:calculate(max, \[22, 20\], 22)

### md:order(22, 20, ?A13)

- md:order(22, 20, "\>")

### md:srl\_compare(22, 20, ?B13)

- md:srl\_compare(22, 20, "\>")

### md:furthest(max, "\[\]", 22, ?C13)

- md:furthest(max, "\[\]", 22, 22)

### md:furthest(max, \[7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 4, ?D13)

- md:furthest(max, \[7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 4, 19)

### md:run(max, \[7, 9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], ?E13, ?F13)

No answers.

### md:furthest(max, \[9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 7, ?G13)

- md:furthest(max, \[9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 7, 19)

### md:run(max, \[9, 10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], ?H13, ?I13)

No answers.

### md:further(max, 9, 7, ?J13)

- md:further(max, 9, 7, 9)

### md:apply(max, \[9, 7\], ?K13)

- md:apply(max, \[9, 7\], 9)

### md:calculate(max, \[9, 7\], ?L13)

- md:calculate(max, \[9, 7\], 9)

### md:order(9, 7, ?M13)

- md:order(9, 7, "\>")

### md:srl\_compare(9, 7, ?N13)

- md:srl\_compare(9, 7, "\>")

### md:furthest(max, \[10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 9, ?O13)

- md:furthest(max, \[10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], 9, 19)

### md:run(max, \[10, 10, 11, 12, 12, 13, 14, 14, 17, 19\], ?P13, ?Q13)

No answers.

### md:further(max, 10, 9, ?R13)

- md:further(max, 10, 9, 10)

### md:apply(max, \[10, 9\], ?S13)

- md:apply(max, \[10, 9\], 10)

### md:calculate(max, \[10, 9\], ?T13)

- md:calculate(max, \[10, 9\], 10)

### md:order(10, 9, ?U13)

- md:order(10, 9, "\>")

### md:srl\_compare(10, 9, ?V13)

- md:srl\_compare(10, 9, "\>")

### md:furthest(max, \[10, 11, 12, 12, 13, 14, 14, 17, 19\], 10, ?W13)

- md:furthest(max, \[10, 11, 12, 12, 13, 14, 14, 17, 19\], 10, 19)

### md:run(max, \[10, 11, 12, 12, 13, 14, 14, 17, 19\], ?X13, ?Y13)

No answers.

### md:further(max, 10, 10, ?Z13)

- md:further(max, 10, 10, 10)

### md:apply(max, \[10, 10\], ?A14)

- md:apply(max, \[10, 10\], 10)

### md:calculate(max, \[10, 10\], ?B14)

- md:calculate(max, \[10, 10\], 10)

### md:order(10, 10, ?C14)

- md:order(10, 10, "=")

### md:srl\_compare(10, 10, ?D14)

- md:srl\_compare(10, 10, "=")

### md:furthest(max, \[11, 12, 12, 13, 14, 14, 17, 19\], 10, ?E14)

- md:furthest(max, \[11, 12, 12, 13, 14, 14, 17, 19\], 10, 19)

### md:run(max, \[11, 12, 12, 13, 14, 14, 17, 19\], ?F14, ?G14)

No answers.

### md:furthest(max, \[12, 12, 13, 14, 14, 17, 19\], 11, ?H14)

- md:furthest(max, \[12, 12, 13, 14, 14, 17, 19\], 11, 19)

### md:run(max, \[12, 12, 13, 14, 14, 17, 19\], ?I14, ?J14)

No answers.

### md:furthest(max, \[12, 13, 14, 14, 17, 19\], 12, ?K14)

- md:furthest(max, \[12, 13, 14, 14, 17, 19\], 12, 19)

### md:run(max, \[12, 13, 14, 14, 17, 19\], ?L14, ?M14)

No answers.

### md:furthest(max, \[13, 14, 14, 17, 19\], 12, ?N14)

- md:furthest(max, \[13, 14, 14, 17, 19\], 12, 19)

### md:run(max, \[13, 14, 14, 17, 19\], ?O14, ?P14)

No answers.

### md:furthest(max, \[14, 14, 17, 19\], 13, ?Q14)

- md:furthest(max, \[14, 14, 17, 19\], 13, 19)

### md:run(max, \[14, 14, 17, 19\], ?R14, ?S14)

No answers.

### md:furthest(max, \[14, 17, 19\], 14, ?T14)

- md:furthest(max, \[14, 17, 19\], 14, 19)

### md:run(max, \[14, 17, 19\], ?U14, ?V14)

No answers.

### md:furthest(max, \[17, 19\], 14, ?W14)

- md:furthest(max, \[17, 19\], 14, 19)

### md:run(max, \[17, 19\], ?X14, ?Y14)

No answers.

### md:further(max, 17, 14, ?Z14)

- md:further(max, 17, 14, 17)

### md:apply(max, \[17, 14\], ?A15)

- md:apply(max, \[17, 14\], 17)

### md:calculate(max, \[17, 14\], ?B15)

- md:calculate(max, \[17, 14\], 17)

### md:order(17, 14, ?C15)

- md:order(17, 14, "\>")

### md:srl\_compare(17, 14, ?D15)

- md:srl\_compare(17, 14, "\>")

### md:furthest(max, \[19\], 17, ?E15)

- md:furthest(max, \[19\], 17, 19)

### md:run(max, \[19\], ?F15, ?G15)

No answers.

### md:further(max, 19, 17, ?H15)

- md:further(max, 19, 17, 19)

### md:apply(max, \[19, 17\], ?I15)

- md:apply(max, \[19, 17\], 19)

### md:calculate(max, \[19, 17\], ?J15)

- md:calculate(max, \[19, 17\], 19)

### md:order(19, 17, ?K15)

- md:order(19, 17, "\>")

### md:srl\_compare(19, 17, ?L15)

- md:srl\_compare(19, 17, "\>")

### md:furthest(max, "\[\]", 19, ?M15)

- md:furthest(max, "\[\]", 19, 19)

### md:furthest(max, \[6, 8\], 3, ?N15)

- md:furthest(max, \[6, 8\], 3, 8)

### md:run(max, \[6, 8\], ?O15, ?P15)

No answers.

### md:further(max, 6, 3, ?Q15)

- md:further(max, 6, 3, 6)

### md:apply(max, \[6, 3\], ?R15)

- md:apply(max, \[6, 3\], 6)

### md:calculate(max, \[6, 3\], ?S15)

- md:calculate(max, \[6, 3\], 6)

### md:order(6, 3, ?T15)

- md:order(6, 3, "\>")

### md:srl\_compare(6, 3, ?U15)

- md:srl\_compare(6, 3, "\>")

### md:furthest(max, \[8\], 6, ?V15)

- md:furthest(max, \[8\], 6, 8)

### md:run(max, \[8\], ?W15, ?X15)

No answers.

### md:further(max, 8, 6, ?Y15)

- md:further(max, 8, 6, 8)

### md:apply(max, \[8, 6\], ?Z15)

- md:apply(max, \[8, 6\], 8)

### md:calculate(max, \[8, 6\], ?A16)

- md:calculate(max, \[8, 6\], 8)

### md:order(8, 6, ?B16)

- md:order(8, 6, "\>")

### md:srl\_compare(8, 6, ?C16)

- md:srl\_compare(8, 6, "\>")

### md:furthest(max, "\[\]", 8, ?D16)

- md:furthest(max, "\[\]", 8, 8)

### md:furthest(max, \[7, 9\], 5, ?E16)

- md:furthest(max, \[7, 9\], 5, 9)

### md:run(max, \[7, 9\], ?F16, ?G16)

No answers.

### md:further(max, 7, 5, ?H16)

- md:further(max, 7, 5, 7)

### md:apply(max, \[7, 5\], ?I16)

- md:apply(max, \[7, 5\], 7)

### md:calculate(max, \[7, 5\], ?J16)

- md:calculate(max, \[7, 5\], 7)

### md:order(7, 5, ?K16)

- md:order(7, 5, "\>")

### md:srl\_compare(7, 5, ?L16)

- md:srl\_compare(7, 5, "\>")

### md:furthest(max, \[9\], 7, ?M16)

- md:furthest(max, \[9\], 7, 9)

### md:run(max, \[9\], ?N16, ?O16)

No answers.

### md:furthest(max, "\[\]", 9, ?P16)

- md:furthest(max, "\[\]", 9, 9)

### md:furthest(max, \[8, 10, 10, 13, 15\], 6, ?Q16)

- md:furthest(max, \[8, 10, 10, 13, 15\], 6, 15)

### md:run(max, \[8, 10, 10, 13, 15\], ?R16, ?S16)

No answers.

### md:furthest(max, \[10, 10, 13, 15\], 8, ?T16)

- md:furthest(max, \[10, 10, 13, 15\], 8, 15)

### md:run(max, \[10, 10, 13, 15\], ?U16, ?V16)

No answers.

### md:furthest(max, \[10, 13, 15\], 10, ?W16)

- md:furthest(max, \[10, 13, 15\], 10, 15)

### md:run(max, \[10, 13, 15\], ?X16, ?Y16)

No answers.

### md:furthest(max, \[13, 15\], 10, ?Z16)

- md:furthest(max, \[13, 15\], 10, 15)

### md:run(max, \[13, 15\], ?A17, ?B17)

No answers.

### md:further(max, 13, 10, ?C17)

- md:further(max, 13, 10, 13)

### md:apply(max, \[13, 10\], ?D17)

- md:apply(max, \[13, 10\], 13)

### md:calculate(max, \[13, 10\], ?E17)

- md:calculate(max, \[13, 10\], 13)

### md:order(13, 10, ?F17)

- md:order(13, 10, "\>")

### md:srl\_compare(13, 10, ?G17)

- md:srl\_compare(13, 10, "\>")

### md:furthest(max, \[15\], 13, ?H17)

- md:furthest(max, \[15\], 13, 15)

### md:run(max, \[15\], ?I17, ?J17)

No answers.

### md:further(max, 15, 13, ?K17)

- md:further(max, 15, 13, 15)

### md:apply(max, \[15, 13\], ?L17)

- md:apply(max, \[15, 13\], 15)

### md:calculate(max, \[15, 13\], ?M17)

- md:calculate(max, \[15, 13\], 15)

### md:order(15, 13, ?N17)

- md:order(15, 13, "\>")

### md:srl\_compare(15, 13, ?O17)

- md:srl\_compare(15, 13, "\>")

### md:furthest(max, "\[\]", 15, ?P17)

- md:furthest(max, "\[\]", 15, 15)

### md:furthest(max, \[7, 9\], 4, ?Q17)

- md:furthest(max, \[7, 9\], 4, 9)

### md:furthest(max, \[4\], 2, ?R17)

- md:furthest(max, \[4\], 2, 4)

### md:run(max, \[4\], ?S17, ?T17)

No answers.

### md:further(max, 4, 2, ?U17)

- md:further(max, 4, 2, 4)

### md:apply(max, \[4, 2\], ?V17)

- md:apply(max, \[4, 2\], 4)

### md:calculate(max, \[4, 2\], ?W17)

- md:calculate(max, \[4, 2\], 4)

### md:order(4, 2, ?X17)

- md:order(4, 2, "\>")

### md:srl\_compare(4, 2, ?Y17)

- md:srl\_compare(4, 2, "\>")

### md:furthest(max, "\[\]", 4, ?Z17)

- md:furthest(max, "\[\]", 4, 4)

### md:furthest(max, \[5\], 3, ?A18)

- md:furthest(max, \[5\], 3, 5)

### md:run(max, \[5\], ?B18, ?C18)

No answers.

### md:further(max, 5, 3, ?D18)

- md:further(max, 5, 3, 5)

### md:apply(max, \[5, 3\], ?E18)

- md:apply(max, \[5, 3\], 5)

### md:calculate(max, \[5, 3\], ?F18)

- md:calculate(max, \[5, 3\], 5)

### md:order(5, 3, ?G18)

- md:order(5, 3, "\>")

### md:srl\_compare(5, 3, ?H18)

- md:srl\_compare(5, 3, "\>")

### md:furthest(max, "\[\]", 5, ?I18)

- md:furthest(max, "\[\]", 5, 5)

### md:furthest(max, "\[\]", 2, ?J18)

- md:furthest(max, "\[\]", 2, 2)

### done(?K18, ?L18, ?M18)

- done(0, requirements, 2)
- done(0, architecture, 3)
- done(0, api, 2)
- done(0, database, 4)
- done(0, backend, 6)
- done(0, frontend, 5)
- done(0, authentication, 3)
- done(0, integration, 4)
- done(0, security review, 3)
- done(0, load test, 2)
- done(0, launch, 1)
- done(1, architecture, 5)
- done(1, api, 4)
- done(1, database, 7)
- done(1, authentication, 6)
- done(1, backend, 8)
- done(1, frontend, 7)
- done(1, backend, 10)
- done(1, integration, 10)
- done(1, integration, 9)
- done(1, integration, 7)
- done(1, security review, 7)
- done(1, load test, 6)
- done(1, launch, 4)
- done(1, launch, 3)
- done(2, database, 9)
- done(2, authentication, 8)
- done(2, backend, 10)
- done(2, frontend, 9)
- done(2, backend, 13)
- done(2, integration, 10)
- done(2, integration, 12)
- done(2, integration, 11)
- done(2, integration, 14)
- done(2, security review, 13)
- done(2, load test, 12)
- done(2, security review, 12)
- done(2, load test, 11)
- done(2, security review, 10)
- done(2, load test, 9)
- done(2, launch, 8)
- done(2, launch, 7)
- done(3, backend, 15)
- done(3, integration, 12)
- done(3, integration, 14)
- done(3, integration, 13)
- done(3, integration, 17)
- done(3, security review, 13)
- done(3, load test, 12)
- done(3, security review, 15)
- done(3, load test, 14)
- done(3, security review, 14)
- done(3, load test, 13)
- done(3, security review, 17)
- done(3, load test, 16)
- done(3, launch, 14)
- done(3, launch, 13)
- done(3, launch, 12)
- done(3, launch, 11)
- done(3, launch, 10)
- done(4, integration, 19)
- done(4, security review, 15)
- done(4, load test, 14)
- done(4, security review, 17)
- done(4, load test, 16)
- done(4, security review, 16)
- done(4, load test, 15)
- done(4, security review, 20)
- done(4, load test, 19)
- done(4, launch, 14)
- done(4, launch, 13)
- done(4, launch, 16)
- done(4, launch, 15)
- done(4, launch, 18)
- done(4, launch, 17)
- done(5, security review, 22)
- done(5, load test, 21)
- done(5, launch, 16)
- done(5, launch, 15)
- done(5, launch, 18)
- done(5, launch, 17)
- done(5, launch, 21)
- done(5, launch, 20)
- done(6, launch, 23)
- done(6, launch, 22)

### md:number(0)

Yes.

### md:is(?N18, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?O18)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:compare(le, 1, 11)

Yes.

### md:order(1, 11, ?P18)

- md:order(1, 11, "\<")

### md:srl\_compare(1, 11, ?Q18)

- md:srl\_compare(1, 11, "\<")

### md:is(?R18, md:native(`add(2, 3)`, \[2, 3\]))

- md:is(5, md:native(`add(2, 3)`, \[2, 3\]))

### md:eval(md:native(`add(2, 3)`, \[2, 3\]), ?S18)

- md:eval(md:native(`add(2, 3)`, \[2, 3\]), 5)

### md:all\_native(\[2, 3\])

Yes.

### md:is(?R18, md:native(`add(2, 2)`, \[2, 2\]))

- md:is(4, md:native(`add(2, 2)`, \[2, 2\]))

### md:eval(md:native(`add(2, 2)`, \[2, 2\]), ?T18)

- md:eval(md:native(`add(2, 2)`, \[2, 2\]), 4)

### md:is(?R18, md:native(`add(3, 4)`, \[3, 4\]))

- md:is(7, md:native(`add(3, 4)`, \[3, 4\]))

### md:eval(md:native(`add(3, 4)`, \[3, 4\]), ?U18)

- md:eval(md:native(`add(3, 4)`, \[3, 4\]), 7)

### md:all\_native(\[3, 4\])

Yes.

### md:is(?R18, md:native(`add(3, 3)`, \[3, 3\]))

- md:is(6, md:native(`add(3, 3)`, \[3, 3\]))

### md:eval(md:native(`add(3, 3)`, \[3, 3\]), ?V18)

- md:eval(md:native(`add(3, 3)`, \[3, 3\]), 6)

### md:all\_native(\[3, 3\])

Yes.

### md:is(?R18, md:native(`add(2, 6)`, \[2, 6\]))

- md:is(8, md:native(`add(2, 6)`, \[2, 6\]))

### md:eval(md:native(`add(2, 6)`, \[2, 6\]), ?W18)

- md:eval(md:native(`add(2, 6)`, \[2, 6\]), 8)

### md:all\_native(\[2, 6\])

Yes.

### md:is(?R18, md:native(`add(2, 5)`, \[2, 5\]))

- md:is(7, md:native(`add(2, 5)`, \[2, 5\]))

### md:eval(md:native(`add(2, 5)`, \[2, 5\]), ?X18)

- md:eval(md:native(`add(2, 5)`, \[2, 5\]), 7)

### md:all\_native(\[2, 5\])

Yes.

### md:is(?R18, md:native(`add(4, 6)`, \[4, 6\]))

- md:is(10, md:native(`add(4, 6)`, \[4, 6\]))

### md:eval(md:native(`add(4, 6)`, \[4, 6\]), ?Y18)

- md:eval(md:native(`add(4, 6)`, \[4, 6\]), 10)

### md:all\_native(\[4, 6\])

Yes.

### md:is(?R18, md:native(`add(6, 4)`, \[6, 4\]))

- md:is(10, md:native(`add(6, 4)`, \[6, 4\]))

### md:eval(md:native(`add(6, 4)`, \[6, 4\]), ?Z18)

- md:eval(md:native(`add(6, 4)`, \[6, 4\]), 10)

### md:all\_native(\[6, 4\])

Yes.

### md:is(?R18, md:native(`add(5, 4)`, \[5, 4\]))

- md:is(9, md:native(`add(5, 4)`, \[5, 4\]))

### md:eval(md:native(`add(5, 4)`, \[5, 4\]), ?A19)

- md:eval(md:native(`add(5, 4)`, \[5, 4\]), 9)

### md:all\_native(\[5, 4\])

Yes.

### md:is(?R18, md:native(`add(4, 3)`, \[4, 3\]))

- md:is(7, md:native(`add(4, 3)`, \[4, 3\]))

### md:eval(md:native(`add(4, 3)`, \[4, 3\]), ?B19)

- md:eval(md:native(`add(4, 3)`, \[4, 3\]), 7)

### md:all\_native(\[4, 3\])

Yes.

### md:is(?R18, md:native(`add(4, 2)`, \[4, 2\]))

- md:is(6, md:native(`add(4, 2)`, \[4, 2\]))

### md:eval(md:native(`add(4, 2)`, \[4, 2\]), ?C19)

- md:eval(md:native(`add(4, 2)`, \[4, 2\]), 6)

### md:is(?R18, md:native(`add(3, 1)`, \[3, 1\]))

- md:is(4, md:native(`add(3, 1)`, \[3, 1\]))

### md:eval(md:native(`add(3, 1)`, \[3, 1\]), ?D19)

- md:eval(md:native(`add(3, 1)`, \[3, 1\]), 4)

### md:all\_native(\[3, 1\])

Yes.

### md:is(?R18, md:native(`add(2, 1)`, \[2, 1\]))

- md:is(3, md:native(`add(2, 1)`, \[2, 1\]))

### md:eval(md:native(`add(2, 1)`, \[2, 1\]), ?E19)

- md:eval(md:native(`add(2, 1)`, \[2, 1\]), 3)

### md:all\_native(\[2, 1\])

Yes.

### md:is(?N18, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?F19)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 11)

Yes.

### md:order(2, 11, ?G19)

- md:order(2, 11, "\<")

### md:srl\_compare(2, 11, ?H19)

- md:srl\_compare(2, 11, "\<")

### md:is(?R18, md:native(`add(5, 3)`, \[5, 3\]))

- md:is(8, md:native(`add(5, 3)`, \[5, 3\]))

### md:eval(md:native(`add(5, 3)`, \[5, 3\]), ?I19)

- md:eval(md:native(`add(5, 3)`, \[5, 3\]), 8)

### md:is(?R18, md:native(`add(4, 5)`, \[4, 5\]))

- md:is(9, md:native(`add(4, 5)`, \[4, 5\]))

### md:eval(md:native(`add(4, 5)`, \[4, 5\]), ?J19)

- md:eval(md:native(`add(4, 5)`, \[4, 5\]), 9)

### md:all\_native(\[4, 5\])

Yes.

### md:is(?R18, md:native(`add(7, 6)`, \[7, 6\]))

- md:is(13, md:native(`add(7, 6)`, \[7, 6\]))

### md:eval(md:native(`add(7, 6)`, \[7, 6\]), ?K19)

- md:eval(md:native(`add(7, 6)`, \[7, 6\]), 13)

### md:all\_native(\[7, 6\])

Yes.

### md:is(?R18, md:native(`add(8, 4)`, \[8, 4\]))

- md:is(12, md:native(`add(8, 4)`, \[8, 4\]))

### md:eval(md:native(`add(8, 4)`, \[8, 4\]), ?L19)

- md:eval(md:native(`add(8, 4)`, \[8, 4\]), 12)

### md:all\_native(\[8, 4\])

Yes.

### md:is(?R18, md:native(`add(7, 4)`, \[7, 4\]))

- md:is(11, md:native(`add(7, 4)`, \[7, 4\]))

### md:eval(md:native(`add(7, 4)`, \[7, 4\]), ?M19)

- md:eval(md:native(`add(7, 4)`, \[7, 4\]), 11)

### md:all\_native(\[7, 4\])

Yes.

### md:is(?R18, md:native(`add(10, 4)`, \[10, 4\]))

- md:is(14, md:native(`add(10, 4)`, \[10, 4\]))

### md:eval(md:native(`add(10, 4)`, \[10, 4\]), ?N19)

- md:eval(md:native(`add(10, 4)`, \[10, 4\]), 14)

### md:all\_native(\[10, 4\])

Yes.

### md:is(?R18, md:native(`add(10, 3)`, \[10, 3\]))

- md:is(13, md:native(`add(10, 3)`, \[10, 3\]))

### md:eval(md:native(`add(10, 3)`, \[10, 3\]), ?O19)

- md:eval(md:native(`add(10, 3)`, \[10, 3\]), 13)

### md:all\_native(\[10, 3\])

Yes.

### md:is(?R18, md:native(`add(10, 2)`, \[10, 2\]))

- md:is(12, md:native(`add(10, 2)`, \[10, 2\]))

### md:eval(md:native(`add(10, 2)`, \[10, 2\]), ?P19)

- md:eval(md:native(`add(10, 2)`, \[10, 2\]), 12)

### md:all\_native(\[10, 2\])

Yes.

### md:is(?R18, md:native(`add(9, 3)`, \[9, 3\]))

- md:is(12, md:native(`add(9, 3)`, \[9, 3\]))

### md:eval(md:native(`add(9, 3)`, \[9, 3\]), ?Q19)

- md:eval(md:native(`add(9, 3)`, \[9, 3\]), 12)

### md:all\_native(\[9, 3\])

Yes.

### md:is(?R18, md:native(`add(9, 2)`, \[9, 2\]))

- md:is(11, md:native(`add(9, 2)`, \[9, 2\]))

### md:eval(md:native(`add(9, 2)`, \[9, 2\]), ?R19)

- md:eval(md:native(`add(9, 2)`, \[9, 2\]), 11)

### md:all\_native(\[9, 2\])

Yes.

### md:is(?R18, md:native(`add(7, 3)`, \[7, 3\]))

- md:is(10, md:native(`add(7, 3)`, \[7, 3\]))

### md:eval(md:native(`add(7, 3)`, \[7, 3\]), ?S19)

- md:eval(md:native(`add(7, 3)`, \[7, 3\]), 10)

### md:all\_native(\[7, 3\])

Yes.

### md:is(?R18, md:native(`add(7, 2)`, \[7, 2\]))

- md:is(9, md:native(`add(7, 2)`, \[7, 2\]))

### md:eval(md:native(`add(7, 2)`, \[7, 2\]), ?T19)

- md:eval(md:native(`add(7, 2)`, \[7, 2\]), 9)

### md:all\_native(\[7, 2\])

Yes.

### md:is(?R18, md:native(`add(7, 1)`, \[7, 1\]))

- md:is(8, md:native(`add(7, 1)`, \[7, 1\]))

### md:eval(md:native(`add(7, 1)`, \[7, 1\]), ?U19)

- md:eval(md:native(`add(7, 1)`, \[7, 1\]), 8)

### md:all\_native(\[7, 1\])

Yes.

### md:is(?R18, md:native(`add(6, 1)`, \[6, 1\]))

- md:is(7, md:native(`add(6, 1)`, \[6, 1\]))

### md:eval(md:native(`add(6, 1)`, \[6, 1\]), ?V19)

- md:eval(md:native(`add(6, 1)`, \[6, 1\]), 7)

### md:all\_native(\[6, 1\])

Yes.

### md:is(?N18, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?W19)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 11)

Yes.

### md:order(3, 11, ?X19)

- md:order(3, 11, "\<")

### md:srl\_compare(3, 11, ?Y19)

- md:srl\_compare(3, 11, "\<")

### md:is(?R18, md:native(`add(9, 6)`, \[9, 6\]))

- md:is(15, md:native(`add(9, 6)`, \[9, 6\]))

### md:eval(md:native(`add(9, 6)`, \[9, 6\]), ?Z19)

- md:eval(md:native(`add(9, 6)`, \[9, 6\]), 15)

### md:all\_native(\[9, 6\])

Yes.

### md:is(?R18, md:native(`add(9, 4)`, \[9, 4\]))

- md:is(13, md:native(`add(9, 4)`, \[9, 4\]))

### md:eval(md:native(`add(9, 4)`, \[9, 4\]), ?A20)

- md:eval(md:native(`add(9, 4)`, \[9, 4\]), 13)

### md:is(?R18, md:native(`add(13, 4)`, \[13, 4\]))

- md:is(17, md:native(`add(13, 4)`, \[13, 4\]))

### md:eval(md:native(`add(13, 4)`, \[13, 4\]), ?B20)

- md:eval(md:native(`add(13, 4)`, \[13, 4\]), 17)

### md:all\_native(\[13, 4\])

Yes.

### md:is(?R18, md:native(`add(12, 3)`, \[12, 3\]))

- md:is(15, md:native(`add(12, 3)`, \[12, 3\]))

### md:eval(md:native(`add(12, 3)`, \[12, 3\]), ?C20)

- md:eval(md:native(`add(12, 3)`, \[12, 3\]), 15)

### md:all\_native(\[12, 3\])

Yes.

### md:is(?R18, md:native(`add(12, 2)`, \[12, 2\]))

- md:is(14, md:native(`add(12, 2)`, \[12, 2\]))

### md:eval(md:native(`add(12, 2)`, \[12, 2\]), ?D20)

- md:eval(md:native(`add(12, 2)`, \[12, 2\]), 14)

### md:all\_native(\[12, 2\])

Yes.

### md:is(?R18, md:native(`add(11, 3)`, \[11, 3\]))

- md:is(14, md:native(`add(11, 3)`, \[11, 3\]))

### md:eval(md:native(`add(11, 3)`, \[11, 3\]), ?E20)

- md:eval(md:native(`add(11, 3)`, \[11, 3\]), 14)

### md:all\_native(\[11, 3\])

Yes.

### md:is(?R18, md:native(`add(11, 2)`, \[11, 2\]))

- md:is(13, md:native(`add(11, 2)`, \[11, 2\]))

### md:eval(md:native(`add(11, 2)`, \[11, 2\]), ?F20)

- md:eval(md:native(`add(11, 2)`, \[11, 2\]), 13)

### md:all\_native(\[11, 2\])

Yes.

### md:is(?R18, md:native(`add(14, 3)`, \[14, 3\]))

- md:is(17, md:native(`add(14, 3)`, \[14, 3\]))

### md:eval(md:native(`add(14, 3)`, \[14, 3\]), ?G20)

- md:eval(md:native(`add(14, 3)`, \[14, 3\]), 17)

### md:all\_native(\[14, 3\])

Yes.

### md:is(?R18, md:native(`add(14, 2)`, \[14, 2\]))

- md:is(16, md:native(`add(14, 2)`, \[14, 2\]))

### md:eval(md:native(`add(14, 2)`, \[14, 2\]), ?H20)

- md:eval(md:native(`add(14, 2)`, \[14, 2\]), 16)

### md:all\_native(\[14, 2\])

Yes.

### md:is(?R18, md:native(`add(13, 1)`, \[13, 1\]))

- md:is(14, md:native(`add(13, 1)`, \[13, 1\]))

### md:eval(md:native(`add(13, 1)`, \[13, 1\]), ?I20)

- md:eval(md:native(`add(13, 1)`, \[13, 1\]), 14)

### md:all\_native(\[13, 1\])

Yes.

### md:is(?R18, md:native(`add(12, 1)`, \[12, 1\]))

- md:is(13, md:native(`add(12, 1)`, \[12, 1\]))

### md:eval(md:native(`add(12, 1)`, \[12, 1\]), ?J20)

- md:eval(md:native(`add(12, 1)`, \[12, 1\]), 13)

### md:all\_native(\[12, 1\])

Yes.

### md:is(?R18, md:native(`add(11, 1)`, \[11, 1\]))

- md:is(12, md:native(`add(11, 1)`, \[11, 1\]))

### md:eval(md:native(`add(11, 1)`, \[11, 1\]), ?K20)

- md:eval(md:native(`add(11, 1)`, \[11, 1\]), 12)

### md:all\_native(\[11, 1\])

Yes.

### md:is(?R18, md:native(`add(10, 1)`, \[10, 1\]))

- md:is(11, md:native(`add(10, 1)`, \[10, 1\]))

### md:eval(md:native(`add(10, 1)`, \[10, 1\]), ?L20)

- md:eval(md:native(`add(10, 1)`, \[10, 1\]), 11)

### md:all\_native(\[10, 1\])

Yes.

### md:is(?R18, md:native(`add(9, 1)`, \[9, 1\]))

- md:is(10, md:native(`add(9, 1)`, \[9, 1\]))

### md:eval(md:native(`add(9, 1)`, \[9, 1\]), ?M20)

- md:eval(md:native(`add(9, 1)`, \[9, 1\]), 10)

### md:all\_native(\[9, 1\])

Yes.

### md:is(?N18, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?N20)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 11)

Yes.

### md:order(4, 11, ?O20)

- md:order(4, 11, "\<")

### md:srl\_compare(4, 11, ?P20)

- md:srl\_compare(4, 11, "\<")

### md:is(?R18, md:native(`add(15, 4)`, \[15, 4\]))

- md:is(19, md:native(`add(15, 4)`, \[15, 4\]))

### md:eval(md:native(`add(15, 4)`, \[15, 4\]), ?Q20)

- md:eval(md:native(`add(15, 4)`, \[15, 4\]), 19)

### md:all\_native(\[15, 4\])

Yes.

### md:is(?R18, md:native(`add(13, 3)`, \[13, 3\]))

- md:is(16, md:native(`add(13, 3)`, \[13, 3\]))

### md:eval(md:native(`add(13, 3)`, \[13, 3\]), ?R20)

- md:eval(md:native(`add(13, 3)`, \[13, 3\]), 16)

### md:all\_native(\[13, 3\])

Yes.

### md:is(?R18, md:native(`add(13, 2)`, \[13, 2\]))

- md:is(15, md:native(`add(13, 2)`, \[13, 2\]))

### md:eval(md:native(`add(13, 2)`, \[13, 2\]), ?S20)

- md:eval(md:native(`add(13, 2)`, \[13, 2\]), 15)

### md:all\_native(\[13, 2\])

Yes.

### md:is(?R18, md:native(`add(17, 3)`, \[17, 3\]))

- md:is(20, md:native(`add(17, 3)`, \[17, 3\]))

### md:eval(md:native(`add(17, 3)`, \[17, 3\]), ?T20)

- md:eval(md:native(`add(17, 3)`, \[17, 3\]), 20)

### md:all\_native(\[17, 3\])

Yes.

### md:is(?R18, md:native(`add(17, 2)`, \[17, 2\]))

- md:is(19, md:native(`add(17, 2)`, \[17, 2\]))

### md:eval(md:native(`add(17, 2)`, \[17, 2\]), ?U20)

- md:eval(md:native(`add(17, 2)`, \[17, 2\]), 19)

### md:all\_native(\[17, 2\])

Yes.

### md:is(?R18, md:native(`add(15, 1)`, \[15, 1\]))

- md:is(16, md:native(`add(15, 1)`, \[15, 1\]))

### md:eval(md:native(`add(15, 1)`, \[15, 1\]), ?V20)

- md:eval(md:native(`add(15, 1)`, \[15, 1\]), 16)

### md:all\_native(\[15, 1\])

Yes.

### md:is(?R18, md:native(`add(14, 1)`, \[14, 1\]))

- md:is(15, md:native(`add(14, 1)`, \[14, 1\]))

### md:eval(md:native(`add(14, 1)`, \[14, 1\]), ?W20)

- md:eval(md:native(`add(14, 1)`, \[14, 1\]), 15)

### md:all\_native(\[14, 1\])

Yes.

### md:is(?R18, md:native(`add(17, 1)`, \[17, 1\]))

- md:is(18, md:native(`add(17, 1)`, \[17, 1\]))

### md:eval(md:native(`add(17, 1)`, \[17, 1\]), ?X20)

- md:eval(md:native(`add(17, 1)`, \[17, 1\]), 18)

### md:all\_native(\[17, 1\])

Yes.

### md:is(?R18, md:native(`add(16, 1)`, \[16, 1\]))

- md:is(17, md:native(`add(16, 1)`, \[16, 1\]))

### md:eval(md:native(`add(16, 1)`, \[16, 1\]), ?Y20)

- md:eval(md:native(`add(16, 1)`, \[16, 1\]), 17)

### md:all\_native(\[16, 1\])

Yes.

### md:is(?N18, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?Z20)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 11)

Yes.

### md:order(5, 11, ?A21)

- md:order(5, 11, "\<")

### md:srl\_compare(5, 11, ?B21)

- md:srl\_compare(5, 11, "\<")

### md:is(?R18, md:native(`add(19, 3)`, \[19, 3\]))

- md:is(22, md:native(`add(19, 3)`, \[19, 3\]))

### md:eval(md:native(`add(19, 3)`, \[19, 3\]), ?C21)

- md:eval(md:native(`add(19, 3)`, \[19, 3\]), 22)

### md:all\_native(\[19, 3\])

Yes.

### md:is(?R18, md:native(`add(19, 2)`, \[19, 2\]))

- md:is(21, md:native(`add(19, 2)`, \[19, 2\]))

### md:eval(md:native(`add(19, 2)`, \[19, 2\]), ?D21)

- md:eval(md:native(`add(19, 2)`, \[19, 2\]), 21)

### md:all\_native(\[19, 2\])

Yes.

### md:is(?R18, md:native(`add(20, 1)`, \[20, 1\]))

- md:is(21, md:native(`add(20, 1)`, \[20, 1\]))

### md:eval(md:native(`add(20, 1)`, \[20, 1\]), ?E21)

- md:eval(md:native(`add(20, 1)`, \[20, 1\]), 21)

### md:all\_native(\[20, 1\])

Yes.

### md:is(?R18, md:native(`add(19, 1)`, \[19, 1\]))

- md:is(20, md:native(`add(19, 1)`, \[19, 1\]))

### md:eval(md:native(`add(19, 1)`, \[19, 1\]), ?F21)

- md:eval(md:native(`add(19, 1)`, \[19, 1\]), 20)

### md:all\_native(\[19, 1\])

Yes.

### md:is(?N18, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?G21)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:all\_native(\[5\])

Yes.

### md:compare(le, 6, 11)

Yes.

### md:order(6, 11, ?H21)

- md:order(6, 11, "\<")

### md:srl\_compare(6, 11, ?I21)

- md:srl\_compare(6, 11, "\<")

### md:is(?R18, md:native(`add(22, 1)`, \[22, 1\]))

- md:is(23, md:native(`add(22, 1)`, \[22, 1\]))

### md:eval(md:native(`add(22, 1)`, \[22, 1\]), ?J21)

- md:eval(md:native(`add(22, 1)`, \[22, 1\]), 23)

### md:all\_native(\[22, 1\])

Yes.

### md:is(?R18, md:native(`add(21, 1)`, \[21, 1\]))

- md:is(22, md:native(`add(21, 1)`, \[21, 1\]))

### md:eval(md:native(`add(21, 1)`, \[21, 1\]), ?K21)

- md:eval(md:native(`add(21, 1)`, \[21, 1\]), 22)

### md:all\_native(\[21, 1\])

Yes.

### question 2(?L21)

- question 2(23)

### finish(?M21)

- finish(23)

### schedule(launch, ?N21, ?O21)

- schedule(launch, 22, 23)

### question 3(?P21)

- question 3(launch)
- question 3(security review)
- question 3(integration)
- question 3(backend)
- question 3(database)
- question 3(architecture)
- question 3(requirements)

### critical(?Q21)

- critical(launch)
- critical(security review)
- critical(integration)
- critical(backend)
- critical(database)
- critical(architecture)
- critical(requirements)

### kept(launch, ?R21)

- kept(launch, security review)

### kept(security review, ?R21)

- kept(security review, integration)

### kept(integration, ?R21)

- kept(integration, backend)

### kept(backend, ?R21)

- kept(backend, database)

### kept(database, ?R21)

- kept(database, architecture)

### kept(architecture, ?R21)

- kept(architecture, requirements)

### kept(requirements, ?R21)

No answers.

### schedule(requirements, ?S21, ?T21)

- schedule(requirements, 0, 2)

### schedule(architecture, 2, ?U21)

- schedule(architecture, 2, 5)

### schedule(api, 2, ?U21)

- schedule(api, 2, 4)

### schedule(architecture, ?S21, ?T21)

- schedule(architecture, 2, 5)

### schedule(database, 5, ?U21)

- schedule(database, 5, 9)

### schedule(api, ?S21, ?T21)

- schedule(api, 2, 4)

### schedule(backend, 4, ?U21)

No answers.

### schedule(database, ?S21, ?T21)

- schedule(database, 5, 9)

### schedule(backend, 9, ?U21)

- schedule(backend, 9, 15)

### schedule(frontend, 4, ?U21)

- schedule(frontend, 4, 9)

### schedule(authentication, 5, ?U21)

- schedule(authentication, 5, 8)

### schedule(backend, ?S21, ?T21)

- schedule(backend, 9, 15)

### schedule(integration, 15, ?U21)

- schedule(integration, 15, 19)

### schedule(frontend, ?S21, ?T21)

- schedule(frontend, 4, 9)

### schedule(integration, 9, ?U21)

No answers.

### schedule(authentication, ?S21, ?T21)

- schedule(authentication, 5, 8)

### schedule(integration, 8, ?U21)

No answers.

### schedule(integration, ?S21, ?T21)

- schedule(integration, 15, 19)

### schedule(security review, 19, ?U21)

- schedule(security review, 19, 22)

### schedule(load test, 19, ?U21)

- schedule(load test, 19, 21)

### schedule(security review, ?S21, ?T21)

- schedule(security review, 19, 22)

### schedule(launch, 22, ?U21)

- schedule(launch, 22, 23)

### schedule(load test, ?S21, ?T21)

- schedule(load test, 19, 21)

### schedule(launch, 21, ?U21)

No answers.

### check 1 holds(?V21, ?W21, ?X21)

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

### md:count("\[\]", ?Y21)

- md:count("\[\]", 0)

### md:compare(ge, 0, `min(0, 1)`)

Yes.

### md:eval(`min(0, 1)`, ?Z21)

- md:eval(`min(0, 1)`, 0)

### md:eval\_args(\[0, 1\], ?A22)

- md:eval\_args(\[0, 1\], \[0, 1\])

### md:apply(min, \[0, 1\], ?B22)

- md:apply(min, \[0, 1\], 0)

### md:calculate(min, \[0, 1\], ?C22)

- md:calculate(min, \[0, 1\], 0)

### md:order(0, 1, ?D22)

- md:order(0, 1, "\<")

### md:srl\_compare(0, 1, ?E22)

- md:srl\_compare(0, 1, "\<")

### md:order(0, 0, ?F22)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?G22)

- md:srl\_compare(0, 0, "=")

### md:count(\[requirements\], ?Y21)

- md:count(\[requirements\], 1)

### md:compare(ge, 1, `min(2, 1)`)

Yes.

### md:eval(`min(2, 1)`, ?H22)

- md:eval(`min(2, 1)`, 1)

### md:eval\_args(\[2, 1\], ?I22)

- md:eval\_args(\[2, 1\], \[2, 1\])

### md:apply(min, \[2, 1\], ?J22)

- md:apply(min, \[2, 1\], 1)

### md:calculate(min, \[2, 1\], ?K22)

- md:calculate(min, \[2, 1\], 1)

### md:order(2, 1, ?L22)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?M22)

- md:srl\_compare(2, 1, "\>")

### md:order(1, 1, ?N22)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?O22)

- md:srl\_compare(1, 1, "=")

### kept(api, ?P22)

- kept(api, requirements)

### md:count(\[architecture\], ?Y21)

- md:count(\[architecture\], 1)

### md:compare(ge, 1, `min(5, 1)`)

Yes.

### md:eval(`min(5, 1)`, ?Q22)

- md:eval(`min(5, 1)`, 1)

### md:eval\_args(\[5, 1\], ?R22)

- md:eval\_args(\[5, 1\], \[5, 1\])

### md:apply(min, \[5, 1\], ?S22)

- md:apply(min, \[5, 1\], 1)

### md:calculate(min, \[5, 1\], ?T22)

- md:calculate(min, \[5, 1\], 1)

### md:order(5, 1, ?U22)

- md:order(5, 1, "\>")

### md:srl\_compare(5, 1, ?V22)

- md:srl\_compare(5, 1, "\>")

### md:count(\[database\], ?Y21)

- md:count(\[database\], 1)

### md:compare(ge, 1, `min(9, 1)`)

Yes.

### md:eval(`min(9, 1)`, ?W22)

- md:eval(`min(9, 1)`, 1)

### md:eval\_args(\[9, 1\], ?X22)

- md:eval\_args(\[9, 1\], \[9, 1\])

### md:apply(min, \[9, 1\], ?Y22)

- md:apply(min, \[9, 1\], 1)

### md:calculate(min, \[9, 1\], ?Z22)

- md:calculate(min, \[9, 1\], 1)

### md:order(9, 1, ?A23)

- md:order(9, 1, "\>")

### md:srl\_compare(9, 1, ?B23)

- md:srl\_compare(9, 1, "\>")

### kept(frontend, ?P22)

- kept(frontend, api)

### md:count(\[api\], ?Y21)

- md:count(\[api\], 1)

### md:compare(ge, 1, `min(4, 1)`)

Yes.

### md:eval(`min(4, 1)`, ?C23)

- md:eval(`min(4, 1)`, 1)

### md:eval\_args(\[4, 1\], ?D23)

- md:eval\_args(\[4, 1\], \[4, 1\])

### md:apply(min, \[4, 1\], ?E23)

- md:apply(min, \[4, 1\], 1)

### md:calculate(min, \[4, 1\], ?F23)

- md:calculate(min, \[4, 1\], 1)

### md:order(4, 1, ?G23)

- md:order(4, 1, "\>")

### md:srl\_compare(4, 1, ?H23)

- md:srl\_compare(4, 1, "\>")

### kept(authentication, ?P22)

- kept(authentication, architecture)

### md:count(\[backend\], ?Y21)

- md:count(\[backend\], 1)

### md:compare(ge, 1, `min(15, 1)`)

Yes.

### md:eval(`min(15, 1)`, ?I23)

- md:eval(`min(15, 1)`, 1)

### md:eval\_args(\[15, 1\], ?J23)

- md:eval\_args(\[15, 1\], \[15, 1\])

### md:apply(min, \[15, 1\], ?K23)

- md:apply(min, \[15, 1\], 1)

### md:calculate(min, \[15, 1\], ?L23)

- md:calculate(min, \[15, 1\], 1)

### md:order(15, 1, ?M23)

- md:order(15, 1, "\>")

### md:srl\_compare(15, 1, ?N23)

- md:srl\_compare(15, 1, "\>")

### md:count(\[integration\], ?Y21)

- md:count(\[integration\], 1)

### md:compare(ge, 1, `min(19, 1)`)

Yes.

### md:eval(`min(19, 1)`, ?O23)

- md:eval(`min(19, 1)`, 1)

### md:eval\_args(\[19, 1\], ?P23)

- md:eval\_args(\[19, 1\], \[19, 1\])

### md:apply(min, \[19, 1\], ?Q23)

- md:apply(min, \[19, 1\], 1)

### md:calculate(min, \[19, 1\], ?R23)

- md:calculate(min, \[19, 1\], 1)

### md:order(19, 1, ?S23)

- md:order(19, 1, "\>")

### md:srl\_compare(19, 1, ?T23)

- md:srl\_compare(19, 1, "\>")

### kept(load test, ?P22)

- kept(load test, integration)

### md:count(\[security review\], ?Y21)

- md:count(\[security review\], 1)

### md:compare(ge, 1, `min(22, 1)`)

Yes.

### md:eval(`min(22, 1)`, ?U23)

- md:eval(`min(22, 1)`, 1)

### md:eval\_args(\[22, 1\], ?V23)

- md:eval\_args(\[22, 1\], \[22, 1\])

### md:apply(min, \[22, 1\], ?W23)

- md:apply(min, \[22, 1\], 1)

### md:calculate(min, \[22, 1\], ?X23)

- md:calculate(min, \[22, 1\], 1)

### md:order(22, 1, ?Y23)

- md:order(22, 1, "\>")

### md:srl\_compare(22, 1, ?Z23)

- md:srl\_compare(22, 1, "\>")

### check 1 fails(?A24, ?B24, ?C24)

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

### check 2 holds(?D24)

- check 2 holds(23)

### md:sum(\[1, 2, 3, 3, 4, 4, 6\], ?E24)

- md:sum(\[1, 2, 3, 3, 4, 4, 6\], 23)

### md:compare(eq, 23, 23)

Yes.

### md:order(23, 23, ?F24)

- md:order(23, 23, "=")

### md:srl\_compare(23, 23, ?G24)

- md:srl\_compare(23, 23, "=")

### md:added(\[1, 2, 3, 3, 4, 4, 6\], 0, none, ?H24)

- md:added(\[1, 2, 3, 3, 4, 4, 6\], 0, none, 23)

### md:run(sum, \[1, 2, 3, 3, 4, 4, 6\], ?I24, ?J24)

No answers.

### md:exactly(0, 1, ?K24)

- md:exactly(0, 1, 1)

### md:added(\[2, 3, 3, 4, 4, 6\], 1, none, ?L24)

- md:added(\[2, 3, 3, 4, 4, 6\], 1, none, 23)

### md:run(sum, \[2, 3, 3, 4, 4, 6\], ?M24, ?N24)

No answers.

### md:exactly(1, 2, ?O24)

- md:exactly(1, 2, 3)

### md:added(\[3, 3, 4, 4, 6\], 3, none, ?P24)

- md:added(\[3, 3, 4, 4, 6\], 3, none, 23)

### md:run(sum, \[3, 3, 4, 4, 6\], ?Q24, ?R24)

No answers.

### md:exactly(3, 3, ?S24)

- md:exactly(3, 3, 6)

### md:added(\[3, 4, 4, 6\], 6, none, ?T24)

- md:added(\[3, 4, 4, 6\], 6, none, 23)

### md:run(sum, \[3, 4, 4, 6\], ?U24, ?V24)

No answers.

### md:exactly(6, 3, ?W24)

- md:exactly(6, 3, 9)

### md:added(\[4, 4, 6\], 9, none, ?X24)

- md:added(\[4, 4, 6\], 9, none, 23)

### md:run(sum, \[4, 4, 6\], ?Y24, ?Z24)

No answers.

### md:exactly(9, 4, ?A25)

- md:exactly(9, 4, 13)

### md:added(\[4, 6\], 13, none, ?B25)

- md:added(\[4, 6\], 13, none, 23)

### md:run(sum, \[4, 6\], ?C25, ?D25)

No answers.

### md:exactly(13, 4, ?E25)

- md:exactly(13, 4, 17)

### md:added(\[6\], 17, none, ?F25)

- md:added(\[6\], 17, none, 23)

### md:run(sum, \[6\], ?G25, ?H25)

No answers.

### md:exactly(17, 6, ?I25)

- md:exactly(17, 6, 23)

### md:added("\[\]", 23, none, ?J25)

- md:added("\[\]", 23, none, 23)

### check 2 fails(?K25)

No answers.

### check 2 holds(23)

Yes.

### finish(23)

Yes.

### schedule(backend, 9, 15)

Yes.

### critical(requirements)

Yes.

### critical(load test)

No.

### md:furthest(max, \[3, 4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 1, 23)

Yes.

### md:furthest(max, \[4, 7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 3, 23)

Yes.

### md:furthest(max, \[7, 8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 4, 23)

Yes.

### md:furthest(max, \[8, 10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 7, 23)

Yes.

### md:furthest(max, \[10, 11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 8, 23)

Yes.

### md:furthest(max, \[11, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 10, 23)

Yes.

### md:furthest(max, \[12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 11, 23)

Yes.

### md:furthest(max, \[13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 12, 23)

Yes.

### md:furthest(max, \[13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 13, 23)

Yes.

### md:furthest(max, \[14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 13, 23)

Yes.

### md:furthest(max, \[14, 15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 14, 23)

Yes.

### md:furthest(max, \[15, 15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 14, 23)

Yes.

### md:furthest(max, \[15, 16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 15, 23)

Yes.

### md:furthest(max, \[16, 16, 17, 17, 18, 18, 20, 21, 22, 23\], 15, 23)

Yes.

### md:furthest(max, \[16, 17, 17, 18, 18, 20, 21, 22, 23\], 16, 23)

Yes.

### md:furthest(max, \[17, 17, 18, 18, 20, 21, 22, 23\], 16, 23)

Yes.

### md:furthest(max, \[17, 18, 18, 20, 21, 22, 23\], 17, 23)

Yes.

### md:furthest(max, \[18, 18, 20, 21, 22, 23\], 17, 23)

Yes.

### md:furthest(max, \[18, 20, 21, 22, 23\], 18, 23)

Yes.

### md:furthest(max, \[20, 21, 22, 23\], 18, 23)

Yes.

### md:furthest(max, \[21, 22, 23\], 20, 23)

Yes.

### md:furthest(max, \[22, 23\], 21, 23)

Yes.

### md:furthest(max, \[23\], 22, 23)

Yes.

### md:furthest(max, "\[\]", 23, 23)

Yes.

### md:furthest(max, \[6, 9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 2, 21)

Yes.

### md:furthest(max, \[9, 11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 6, 21)

Yes.

### md:furthest(max, \[11, 12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 9, 21)

Yes.

### md:furthest(max, \[12, 12, 13, 14, 14, 15, 16, 16, 19, 21\], 11, 21)

Yes.

### md:furthest(max, \[12, 13, 14, 14, 15, 16, 16, 19, 21\], 12, 21)

Yes.

### md:furthest(max, \[13, 14, 14, 15, 16, 16, 19, 21\], 12, 21)

Yes.

### md:furthest(max, \[14, 14, 15, 16, 16, 19, 21\], 13, 21)

Yes.

### md:furthest(max, \[14, 15, 16, 16, 19, 21\], 14, 21)

Yes.

### md:furthest(max, \[15, 16, 16, 19, 21\], 14, 21)

Yes.

### md:furthest(max, \[16, 16, 19, 21\], 15, 21)

Yes.

### md:furthest(max, \[16, 19, 21\], 16, 21)

Yes.

### md:furthest(max, \[19, 21\], 16, 21)

Yes.

### md:furthest(max, \[21\], 19, 21)

Yes.

### md:furthest(max, "\[\]", 21, 21)

Yes.

### md:furthest(max, \[7, 10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 3, 22)

Yes.

### md:furthest(max, \[10, 12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 7, 22)

Yes.

### md:furthest(max, \[12, 13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 10, 22)

Yes.

### md:furthest(max, \[13, 13, 14, 15, 15, 16, 17, 17, 20, 22\], 12, 22)

Yes.

### md:furthest(max, \[13, 14, 15, 15, 16, 17, 17, 20, 22\], 13, 22)

Yes.

### md:furthest(max, \[14, 15, 15, 16, 17, 17, 20, 22\], 13, 22)

Yes.

### md:furthest(max, \[15, 15, 16, 17, 17, 20, 22\], 14, 22)

Yes.

### md:furthest(max, \[15, 16, 17, 17, 20, 22\], 15, 22)

Yes.

### md:furthest(max, \[16, 17, 17, 20, 22\], 15, 22)

Yes.

### md:furthest(max, \[17, 17, 20, 22\], 16, 22)

Yes.

### md:furthest(max, \[17, 20, 22\], 17, 22)

Yes.

### md:furthest(max, \[20, 22\], 17, 22)

Yes.

### md:furthest(max, \[22\], 20, 22)

Yes.

### md:furthest(max, "\[\]", 22, 22)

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

### md:furthest(max, \[6, 8\], 3, 8)

Yes.

### md:furthest(max, \[8\], 6, 8)

Yes.

### md:furthest(max, "\[\]", 8, 8)

Yes.

### md:furthest(max, \[7, 9\], 5, 9)

Yes.

### md:furthest(max, \[9\], 7, 9)

Yes.

### md:furthest(max, "\[\]", 9, 9)

Yes.

### md:furthest(max, \[8, 10, 10, 13, 15\], 6, 15)

Yes.

### md:furthest(max, \[10, 10, 13, 15\], 8, 15)

Yes.

### md:furthest(max, \[10, 13, 15\], 10, 15)

Yes.

### md:furthest(max, \[13, 15\], 10, 15)

Yes.

### md:furthest(max, \[15\], 13, 15)

Yes.

### md:furthest(max, "\[\]", 15, 15)

Yes.

### md:furthest(max, \[7, 9\], 4, 9)

Yes.

### md:furthest(max, \[4\], 2, 4)

Yes.

### md:furthest(max, "\[\]", 4, 4)

Yes.

### md:furthest(max, \[5\], 3, 5)

Yes.

### md:furthest(max, "\[\]", 5, 5)

Yes.

### md:furthest(max, "\[\]", 2, 2)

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
