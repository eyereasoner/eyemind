## Answers

### state(full, ?n, ?a, ?b, ?c)

- state(full, 0, 0, 0, 0)
- state(full, 1, 0, 0, 1)
- state(full, 2, 0, 1, 1)
- state(full, 3, 0, 1, 0)
- state(full, 4, 1, 1, 0)
- state(full, 5, 1, 1, 1)
- state(full, 6, 1, 0, 1)
- state(full, 7, 1, 0, 0)
- state(full, 8, 0, 0, 0)
- state(full, 9, 0, 0, 1)

### state(stutter, ?n, ?a, ?b, ?c)

- state(stutter, 0, 0, 0, 0)
- state(stutter, 1, 0, 0, 1)
- state(stutter, 2, 0, 0, 1)
- state(stutter, 3, 0, 1, 1)
- state(stutter, 4, 0, 1, 1)
- state(stutter, 5, 0, 1, 0)

### smooth(?run)

- smooth(full)

## Check results

- [x] moved(?run, ?n, ?bits): holds for 14 answers, shares only clock
- [x] smooth(?run): holds for 1 answer, shares the rules of state
