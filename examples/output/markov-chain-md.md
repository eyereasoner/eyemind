## Answers

### level(good, ?step, ?alpha, ?beta, ?gamma)

- level(good, 0, 0.6, 0.3, 0.1)
- level(good, 1, 0.535, 0.325, 0.14)
- level(good, 2, 0.4955, 0.34275, 0.16175)
- level(good, 3, 0.4711125, 0.3546875, 0.1742)

### level(leaking, ?step, ?alpha, ?beta, ?gamma)

- level(leaking, 0, 0.6, 0.3, 0.1)

### refused(?plan, ?tank)

- refused(leaking, beta)

## Check results

- [x] level(?plan, ?step, ?a, ?b, ?c): holds for 5 answers, shares nothing
- [x] refused(?plan, ?tank): holds for 1 answer, shares only row
