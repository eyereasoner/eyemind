## Answers

### claims(?report, Milan, "walking score", 4)

- claims(original, Milan, walking score, 4)

### measured(Milan, "walking score", ?score)

- measured(Milan, walking score, 6)

### wrong(?report, ?claimed, ?measured)

- wrong(original, 4, 6)

### right(?report)

- right(corrected)

## Check results

- [x] wrong(?report, ?value, ?real): holds for 1 answer, shares the rules of claims
- [x] claims(?report, ?who, ?what, ?value): holds for 2 answers, shares only quotes
