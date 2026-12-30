## Answers

### known(?name, ?document, ?date)

- known(Alice, <https://alice.example/profile>, 2026-12-30)
- known(Bob, <https://bob.example/>, 2026-12-29)

### unknown(?name)

- unknown(Carol)

## Check results

- [x] known(?name, ?document, ?date): holds for 2 answers, shares the rules of known and retrieved
- [x] unknown(?name): holds for 1 answer, shares the rules of retrieved
