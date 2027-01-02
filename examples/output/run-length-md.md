## Answers

### runs(?name, ?runs)

- runs(alone, ((busy, 1)))
- runs(example, ((idle, 3), (busy, 2), (idle, 1)))
- runs(nothing, ())

### restored(?name, ?samples)

- restored(alone, (busy))
- restored(example, (idle, idle, idle, busy, busy, idle))
- restored(nothing, ())

## Check results

- [x] restored(?name, ?samples): holds for 3 answers, shares only log
- [x] runs(?name, ?runs): holds for 3 answers, shares only log
