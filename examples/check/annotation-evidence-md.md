# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### note(?note, ?s, ?p, ?o)

- note(t, a, name, Alice)

### author(?s, ?who)

- author(a, Bob)

### written(?s, ?day)

- written(a, 2021-07-07)

### about(?who, ?s)

- about(Bob, a)
- about(Eve, a)

## Check results

- [x] author(?s, ?who): holds for 1 answer, shares only stands, writer and quotes
- [x] written(?s, ?day): holds for 1 answer, shares the rules of written and note

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
