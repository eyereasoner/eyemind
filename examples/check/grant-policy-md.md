# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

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

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
