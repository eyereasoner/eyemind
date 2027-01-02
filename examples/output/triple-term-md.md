## Answers

### knows(?x, ?y)

- knows(Bob, Carol)

### open(?who, ?claim)

- open(Eve, (Bob, knows, Dan))

## Check results

- [x] knows(?x, ?y): holds for 1 answer, shares only claims
- [x] open(?who, ?claim): holds for 1 answer, shares the rules of open
