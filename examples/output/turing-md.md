## Answers

### result(?tape, ?out)

- result((), (1, "#"))
- result((1, 0, 1, 0, 0, 1), (1, 0, 1, 0, 1, 0, "#"))
- result((1, 0, 1, 1, 1, 1), (1, 1, 0, 0, 0, 0, "#"))
- result((1, 1, 1, 1, 1, 1), (1, 0, 0, 0, 0, 0, 0, "#"))

### moves(?tape, ?n)

- moves((), 2)
- moves((1, 0, 1, 0, 0, 1), 9)
- moves((1, 0, 1, 1, 1, 1), 12)
- moves((1, 1, 1, 1, 1, 1), 14)

## Check results

- [x] result(?tape, ?out): holds for 4 answers, shares only tape
- [x] result((?a, ?b, ?c, ?d, ?e, ?f), (?u, ?v, ?w, ?x, ?y, ?z, "#")): holds for 2 answers, shares nothing
