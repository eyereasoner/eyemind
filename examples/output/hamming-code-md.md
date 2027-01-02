## Answers

### wrong(?name, ?place)

- wrong(damaged, 5)
- wrong(intact, 0)
- wrong(last bit, 7)

### repaired(?name, ?bits)

- repaired(damaged, (1, 0, 1, 1, 0, 1, 0))
- repaired(intact, (1, 0, 1, 1, 0, 1, 0))
- repaired(last bit, (0, 0, 0, 0, 0, 0, 0))

### message(?name, ?bits)

- message(damaged, (1, 0, 1, 0))
- message(intact, (1, 0, 1, 0))
- message(last bit, (0, 0, 0, 0))

## Check results

- [x] repaired(?name, (?a, ?b, ?c, ?d, ?e, ?f, ?g)): holds for 3 answers, shares nothing
