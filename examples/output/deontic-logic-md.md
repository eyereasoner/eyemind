## Answers

### violation(?person, ?action, ?kind)

- violation(Alice, ask for consent, duty not done)
- violation(Alice, share the record, "forbidden, and done")

### repaired(?person, ?action)

- repaired(Alice, share the record)

### review(?person, ?action)

- review(Alice, ask for consent)

## Check results

- [x] violation(?person, ?action, "duty not done"): holds for 1 answer, shares only must and omitted
- [x] repaired(?person, ?action): holds for 1 answer, shares the rules of violation and repaired
