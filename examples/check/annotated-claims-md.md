# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### decision(?action, ?source, ?score)

- decision(avoid the bridge, authority, 9310)

### rank(?source, ?status, ?score, ?rank)

- rank(anonymous post, open, 700, 2)
- rank(authority, closed, 9310, 1)

## Check results

- [x] decision(?action, ?source, ?score): holds for 1 answer, shares the rules of score, decision, rank and higher

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
