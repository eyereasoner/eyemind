<!-- A system moves among three states by chance. Shows exact decimals in recursion with a counter, and a row that is refused because it is
     not complete. Historical source: Andrei Markov's study of Eugene Onegin, 1913. -->

# Where does the water go?

Three tanks have pipes between them. At each step **a fixed part** flows on.

## Facts

Plan, tank, and which part goes to alpha, to beta and to gamma.

- row(good, alpha, 0.8, 0.15, 0.05)
- row(good, beta, 0.1, 0.7, 0.2)
- row(good, gamma, 0.25, 0.25, 0.5)

In this plan a pipe of beta is missing something.

- row(leaking, alpha, 0.8, 0.15, 0.05)
- row(leaking, beta, 0.1, 0.7, 0.19)
- row(leaking, gamma, 0.25, 0.25, 0.5)

- start(good, 0.6, 0.3, 0.1)
- start(leaking, 0.6, 0.3, 0.1)

- steps(3)

## Rules

### valid(?plan, ?tank, ?a, ?b, ?c) if

- row(?plan, ?tank, ?a, ?b, ?c)
- min(?a, min(?b, ?c)) >= 0
- ?a + ?b + ?c = 1

### level(?plan, 0, ?a, ?b, ?c) if

- start(?plan, ?a, ?b, ?c)

### level(?plan, ?next, ?x, ?y, ?z) if

- level(?plan, ?n, ?u, ?v, ?w)
- valid(?plan, alpha, ?a, ?b, ?c)
- valid(?plan, beta, ?d, ?e, ?f)
- valid(?plan, gamma, ?g, ?h, ?i)
- steps(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?x = ?u * ?a + ?v * ?d + ?w * ?g
- ?y = ?u * ?b + ?v * ?e + ?w * ?h
- ?z = ?u * ?c + ?v * ?f + ?w * ?i

### refused(?plan, ?tank) if

- row(?plan, ?tank, ?a, ?b, ?c)
- not valid(?plan, ?tank, ?a, ?b, ?c)

## Questions

- level(good, ?step, ?alpha, ?beta, ?gamma)
- level(leaking, ?step, ?alpha, ?beta, ?gamma)
- refused(?plan, ?tank)

## Checks

No water is lost.

### level(?plan, ?step, ?a, ?b, ?c) only if

- ?a + ?b + ?c = 1
- min(?a, min(?b, ?c)) > 0

### refused(?plan, ?tank) only if

- row(?plan, ?tank, ?a, ?b, ?c)
- ?a + ?b + ?c != 1

## Expectations

- [x] level(good, 1, 0.535, 0.325, 0.14)
- [x] level(good, 2, 0.4955, 0.34275, 0.16175)
- [x] level(good, 3, 0.4711125, 0.3546875, 0.1742)
- [x] refused(leaking, beta)
