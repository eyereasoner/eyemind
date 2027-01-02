# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### holds(?s, ?p, ?o, ?notebook)

- holds(Bob, avoids, Carol, the blue notebook)
- holds(Bob, knows, Carol, the red notebook)
- holds(Bob, knows, Dan, the blue notebook)

### agreed(?s, ?p, ?o)

No answers.

## Check results

- [x] holds(?s, ?p, ?o, ?notebook): holds for 3 answers, shares only claims and accepts

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
