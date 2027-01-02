# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### shown(?n, ?p, ?q, ?error)

- shown(10, 8119, 5741, -1)
- shown(15, 665857, 470832, 1)

### tops(?sum)

- tops(13859)

## Check results

- [x] fraction(?n, ?p, ?q): holds for 16 answers, shares only last

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
