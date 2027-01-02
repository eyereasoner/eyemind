## Answers

### answer(?name, ?type)

- answer(branch, integer)
- answer(call identity, integer)
- answer(compose, ((t1, to, t2), to, ((t0, to, t1), to, (t0, to, t2))))
- answer(constant, (t0, to, (t1, to, t0)))
- answer(first of pair, boolean)
- answer(identity, (t0, to, t0))

### refused(?name)

- refused(mistake)

## Check results

- [x] answer(?name, ?type): holds for 6 answers, shares the rules of answer, type, part and search
