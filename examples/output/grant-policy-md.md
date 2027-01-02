## Answers

### grant(?person)

- grant(Ann)
- grant(Cara)
- grant(Dan)

### extra(?person)

- extra(Ann)
- extra(Dan)

### refused(?person, ?reason)

- refused(Bob, the income is too high)
- refused(Eve, there was a grant before)

## Check results

- [x] grant(?person): holds for 3 answers, shares only applicant, limit and received
- [x] extra(?person): holds for 2 answers, shares the rules of grant
