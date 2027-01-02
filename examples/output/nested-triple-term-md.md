## Answers

### knows(?x, ?y)

- knows(Bob, Carol)

### source(?who, ?reviewer)

- source(Alice, auditor)

### doubtful(?sentence, ?reviewer)

- doubtful((Bob, knows, Dan), auditor)

## Check results

- [x] knows(?x, ?y): holds for 1 answer, shares only approves
- [x] source(?who, ?reviewer): holds for 1 answer, shares nothing
