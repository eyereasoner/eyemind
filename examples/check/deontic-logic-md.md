# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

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

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
