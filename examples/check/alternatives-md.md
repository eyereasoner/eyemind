# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### route(Paris, ?to, ?minutes)

- route(Paris, Brussels, 82)
- route(Paris, Lille, 180)

### possible(Paris)

Yes.

### suggestion(Paris, ?to)

- suggestion(Paris, Brussels)

## Check results

- [x] suggestion(?from, ?to): holds for 1 answer, shares the rules of route and suggestion

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
