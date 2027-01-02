## Answers

### first(?item)

- first(1)

### second(?item, ?color)

- second([something], red)

### inner(?item)

- inner(2)

### carriage(?item)

- carriage(1)
- carriage([something])
- carriage((2))

## Check results

- [x] carriage(?item): holds for 3 answers, shares the rules of carriage and walk
- [x] second(?item, ?color): holds for 1 answer, shares only color and train
- [x] inner(?item): holds for 1 answer, shares only train

[something]: #something
