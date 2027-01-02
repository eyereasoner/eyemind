<!-- An auditor reviews a claim, and the claim is about Bob and Carol. Shows a list inside a list, which one pattern
     opens at once. -->

# What is in the box inside the box?

The auditor speaks about Alice. Alice speaks about Bob. **We want to know about Bob.**

## Facts

- approves(auditor, (Alice, claims, (Bob, knows, Carol)))
- rejects(auditor, (Eve, claims, (Bob, knows, Dan)))

## Rules

### knows(?x, ?y) if

- approves(?reviewer, (?who, claims, (?x, knows, ?y)))

### source(?who, ?reviewer) if

- approves(?reviewer, (?who, claims, ?sentence))

### doubtful(?sentence, ?reviewer) if

- rejects(?reviewer, (?who, claims, ?sentence))

## Questions

- knows(?x, ?y)
- source(?who, ?reviewer)
- doubtful(?sentence, ?reviewer)

## Checks

Who speaks is not who is spoken about.

### knows(?x, ?y) only if

- count(source(?x, ?reviewer)) = 0
- count(doubtful((?x, knows, ?y), ?reviewer)) = 0

### source(?who, ?reviewer) only if

- count(rejects(?reviewer, (?who, claims, ?sentence))) = 0

## Expectations

- [x] knows(Bob, Carol)
- [ ] knows(Bob, Dan)
- [x] source(Alice, auditor)
- [x] doubtful((Bob, knows, Dan), auditor)
