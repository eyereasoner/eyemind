# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### documented(?s, ?p, ?o, ?who, ?date)

- documented(Alice, name, Alice Martin, Carol, 2025-01-15)

### undated(?note, ?who)

- undated(claim2, Dave)

## Check results

- [x] documented(?s, ?p, ?o, ?who, ?date): holds for 1 answer, shares only stands
- [x] undated(?note, ?who): holds for 1 answer, shares only recorded

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
