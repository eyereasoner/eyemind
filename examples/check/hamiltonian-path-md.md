# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### routes(?number)

- routes(120)

### route(v5, v1, v2, v3, v6, ?last)

- route(v5, v1, v2, v3, v6, v4)

## Check results

- [x] route(?a, ?b, ?c, ?d, ?e, ?f): holds for 120 answers, shares the rules of route, start and next

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
