# Message 1

## Answers

### granted(?request, ?person)

- granted(<https://example.org/badges#request1>, <https://example.org/badges#alice>)

### refused(?request, ?person)

No answers.

## Check results

- [ ] refused(?request, ?person): nothing to check

# Message 2

## Answers

### granted(?request, ?person)

No answers.

### refused(?request, ?person)

- refused(<https://example.org/badges#request2>, <https://example.org/badges#bob>)

## Check results

- [x] refused(?request, ?person): holds for 1 answer, shares only department, clearance and requires

# Message 3

## Answers

### granted(?request, ?person)

- granted(<https://example.org/badges#request3>, <https://example.org/badges#dave>)

### refused(?request, ?person)

- refused(<https://example.org/badges#request4>, <https://example.org/badges#erin>)

## Check results

- [x] refused(?request, ?person): holds for 1 answer, shares only department, clearance and requires
