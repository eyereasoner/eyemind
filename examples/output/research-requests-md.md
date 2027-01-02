# Message 1

## Answers

### reply(?request, ?text)

- reply(<https://example.org/research-requests#ready>, go ahead)

### because(?request, ?what)

No answers.

## Check results

- [x] reply(?request, ?text): holds for 1 answer, shares the rules of reply
- [x] reply(?request, go ahead): holds for 1 answer, shares only decision

# Message 2

## Answers

### reply(?request, ?text)

- reply(<https://example.org/research-requests#pending>, bring evidence first)

### because(?request, ?what)

- because(<https://example.org/research-requests#pending>, <https://example.org/research-requests#credit>)

## Check results

- [x] reply(?request, ?text): holds for 1 answer, shares the rules of reply
- [ ] reply(?request, go ahead): nothing to check

# Message 3

## Answers

### reply(?request, ?text)

- reply(<https://example.org/research-requests#marketing>, not covered by the agreement)

### because(?request, ?what)

- because(<https://example.org/research-requests#marketing>, <https://example.org/research-requests#scope>)

## Check results

- [x] reply(?request, ?text): holds for 1 answer, shares the rules of reply
- [ ] reply(?request, go ahead): nothing to check
